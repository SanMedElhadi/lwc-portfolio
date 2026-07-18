import { LightningElement } from 'lwc';

export default class Chat extends LightningElement {
  draft = '';
  isLoading = false;
  _id = 0;
  messages = [
    this._msg('AI', "Hi! Ask me anything about my background, projects, or skills.")
  ];

  _msg(who, text) {
    this._id += 1;
    return {
      id: this._id,
      who,
      text,
      cssClass:
        who === 'You'
          ? 'slds-m-bottom_small slds-text-align_right'
          : 'slds-m-bottom_small'
    };
  }

  handleInput(event) {
    this.draft = event.target.value;
  }

  handleKeyup(event) {
    if (event.key === 'Enter') {
      this.handleSend();
    }
  }

  async handleSend() {
    const question = this.draft.trim();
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
   * point fetch() at it.
   *
   * Example serverless handler is described in the README.
   * ============================================================
   */
  async askBackend(question) {
    const ENDPOINT = '/api/chat'; // your serverless function

    // Until the backend exists, return a canned reply so the UI works.
    if (!Chat.BACKEND_ENABLED) {
      await new Promise((r) => setTimeout(r, 600));
      return `(${'demo mode'}) You asked: "${question}". Wire up /api/chat to get real answers — see the README.`;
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
}

// Flip to true once your /api/chat endpoint is live.
Chat.BACKEND_ENABLED = false;
