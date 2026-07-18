import { LightningElement } from 'lwc';

// ── Illustration toggle ─────────────────────────────────────
// Set to false to remove the chat empty-state illustration entirely.
const CHAT_ART_ENABLED = true;

const SUGGESTIONS = [
  "What do you know about LWC?",
  'Tell me about your experience',
  'Are you available for work?'
];

export default class Chat extends LightningElement {
  draft = '';
  isLoading = false;
  _id = 0;
  suggestions = SUGGESTIONS;
  messages = [
    this._msg('AI', "Hi! I'm Mohammed's assistant. Ask me about his experience, skills, certifications, or availability.")
  ];

  // Show the illustration only before the first user message.
  get showArt() {
    return CHAT_ART_ENABLED && this.messages.length <= 1;
  }

  _msg(who, text) {
    this._id += 1;
    const me = who === 'You';
    return {
      id: this._id,
      who,
      text,
      me,
      rowClass: me ? 'chat-row chat-row_me' : 'chat-row',
      bubbleClass: me ? 'chat-bubble chat-bubble_me' : 'chat-bubble chat-bubble_ai'
    };
  }

  handleInput(event) {
    this.draft = event.target.value;
  }

  handleKeyup(event) {
    if (event.key === 'Enter') this.handleSend();
  }

  handleSuggest(event) {
    this.send(event.currentTarget.dataset.q);
  }

  handleSend() {
    this.send(this.draft);
  }

  async send(raw) {
    const question = (raw || '').trim();
    if (!question || this.isLoading) return;

    this.messages = [...this.messages, this._msg('You', question)];
    this.draft = '';
    this.isLoading = true;

    try {
      const answer = await this.askBackend(question);
      this.messages = [...this.messages, this._msg('AI', answer)];
    } catch (err) {
      this.messages = [
        ...this.messages,
        this._msg('AI', 'Sorry — something went wrong reaching the assistant.')
      ];
      // eslint-disable-next-line no-console
      console.error(err);
    } finally {
      this.isLoading = false;
    }
  }

  /*
   * ============================================================
   * API STUB — wire this to your own backend.
   * ------------------------------------------------------------
   * Static hosts (Vercel, Netlify) can't hold a secret API key in
   * client code, so DON'T call the LLM provider directly from here.
   * Instead deploy a tiny serverless function (e.g. Vercel
   * /api/chat) that holds the key and proxies the request, then
   * point fetch() at it. Example handler is in the README.
   * ============================================================
   */
  async askBackend(question) {
    const ENDPOINT = '/api/chat';

    // Demo mode: canned, keyword-based replies so the UI works offline.
    if (!Chat.BACKEND_ENABLED) {
      await new Promise((r) => setTimeout(r, 700));
      return this.localAnswer(question);
    }

    const res = await fetch(ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ question })
    });
    if (!res.ok) throw new Error(`Backend returned ${res.status}`);
    const data = await res.json();
    return data.answer;
  }

  localAnswer(question) {
    const s = question.toLowerCase();
    if (/lwc|lightning|component|slds|front/.test(s))
      return 'Mohammed builds Lightning Web Components with SLDS daily — internal sales tooling, reusable console toolkits, and this very portfolio, which runs LWC OSS entirely outside a Salesforce org. He is also a Certified JavaScript Developer.';
    if (/apex|integration|rest|backend|api/.test(s))
      return 'On the Apex side he designs bulkified services and REST integrations with external systems (billing, middleware), keeping 90%+ test coverage. He is a Certified Platform Developer I.';
    if (/experience|work|job|company|levio|soljit/.test(s))
      return 'Currently a Salesforce Consultant & Developer at Levio (2024–present), after two years as a Junior Developer at Soljit. He has shipped 10+ projects and 10+ LWCs end-to-end: discovery, build, testing, adoption.';
    if (/cert|badge|credential/.test(s))
      return 'He holds 5 Salesforce credentials — Agentforce Specialist, Platform Developer I, Administrator, JavaScript Developer, and Process Automation — plus AWS AI and cloud-dev programs.';
    if (/hire|available|contact|email|reach|talk|work with/.test(s))
      return "He's open to work! The fastest way to reach him is email — scroll to the Contact section, or hit 'Let's talk' up top.";
    if (/skill|stack|tech|tool|know/.test(s))
      return 'Core stack: LWC, Aura, Apex, SOQL, SLDS and Flows on Salesforce; JavaScript, HTML, CSS, Jest and Git on the web; plus Sales, Service and Experience Cloud.';
    return 'Great question! Mohammed is a Salesforce Developer specializing in LWC, SLDS and Apex. Try asking about his experience, his stack, or his certifications.';
  }
}

// Flip to true once your /api/chat endpoint is live.
Chat.BACKEND_ENABLED = false;
