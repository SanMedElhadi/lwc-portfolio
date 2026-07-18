// api/chat.js — Vercel serverless proxy to the Agentforce Agent API.
// Runs server-side ONLY. Holds the Salesforce credentials so they never
// reach the browser. The front end just POSTs { question } and reads { answer }.
//
// Set these in Vercel → Project → Settings → Environment Variables:
//   SF_MY_DOMAIN_URL   e.g. https://your-domain.my.salesforce.com  (NOT the lightning.force.com URL)
//   SF_CONSUMER_KEY    consumer key from your External Client App
//   SF_CONSUMER_SECRET consumer secret from your External Client App
//   SF_AGENT_ID        the ID of your activated Agentforce agent

const {
  SF_MY_DOMAIN_URL,
  SF_CONSUMER_KEY,
  SF_CONSUMER_SECRET,
  SF_AGENT_ID
} = process.env;

// Agent API base. If your org is on Government Cloud, use api.gov.salesforce.com.
const AGENT_API = 'https://api.salesforce.com/einstein/ai-agent/v1';

// Cache the client-credentials token across warm invocations.
let cachedToken = null;
let tokenExpiry = 0;

async function getToken() {
  if (cachedToken && Date.now() < tokenExpiry) return cachedToken;
  const res = await fetch(`${SF_MY_DOMAIN_URL}/services/oauth2/token`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      grant_type: 'client_credentials',
      client_id: SF_CONSUMER_KEY,
      client_secret: SF_CONSUMER_SECRET
    })
  });
  if (!res.ok) throw new Error(`Token ${res.status}: ${await res.text()}`);
  const data = await res.json();
  cachedToken = data.access_token;
  tokenExpiry = Date.now() + 25 * 60 * 1000; // refresh a little early
  return cachedToken;
}

async function startSession(token) {
  const res = await fetch(`${AGENT_API}/agents/${SF_AGENT_ID}/sessions`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      externalSessionKey: crypto.randomUUID(),
      instanceConfig: { endpoint: SF_MY_DOMAIN_URL },
      streamingCapabilities: { chunkTypes: ['Text'] },
      bypassUser: true // use the agent-assigned user (client-credentials flow)
    })
  });
  if (!res.ok) throw new Error(`Start session ${res.status}: ${await res.text()}`);
  return (await res.json()).sessionId;
}

async function sendMessage(token, sessionId, text) {
  const res = await fetch(`${AGENT_API}/sessions/${sessionId}/messages`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      message: { sequenceId: Date.now(), type: 'Text', text }
    })
  });
  if (!res.ok) throw new Error(`Send message ${res.status}: ${await res.text()}`);
  const data = await res.json();
  // Synchronous responses arrive in data.messages[].message
  return (data.messages || [])
    .map((m) => m.message)
    .filter(Boolean)
    .join('\n') || '…';
}

async function endSession(token, sessionId) {
  try {
    await fetch(`${AGENT_API}/sessions/${sessionId}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}`, 'x-session-end-reason': 'UserRequest' }
    });
  } catch (_) {
    /* best-effort cleanup */
  }
}

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  const { question } = req.body || {};
  if (!question) return res.status(400).json({ error: 'Missing question' });

  try {
    const token = await getToken();
    const sessionId = await startSession(token);
    const answer = await sendMessage(token, sessionId, question);
    await endSession(token, sessionId); // stateless: one session per question
    return res.status(200).json({ answer });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'Agent request failed' });
  }
}
