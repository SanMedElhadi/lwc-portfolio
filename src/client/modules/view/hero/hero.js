import { LightningElement, api } from 'lwc';

export default class Hero extends LightningElement {
  @api profile = {};

  tagText = '';
  _timer;
  _phrases = [];
  _phraseIdx = 0;
  _charIdx = 0;
  typingSpeedMs = 78;
  pauseMs = 1600;

  get name() {
    return this.profile.name;
  }
  get firstName() {
    return (this.profile.name || '').split(' ')[0];
  }
  get initials() {
    return (this.profile.name || '')
      .split(' ')
      .filter(Boolean)
      .slice(0, 2)
      .map((w) => w.charAt(0).toUpperCase())
      .join('');
  }
  get status() {
    return this.profile.status;
  }
  get intro() {
    return this.profile.intro;
  }
  get pills() {
    return this.profile.pills || [];
  }
  get ctas() {
    return (this.profile.ctas || []).map((c) => ({
      ...c,
      cssClass: `slds-button slds-button_${c.variant}`
    }));
  }

  connectedCallback() {
    this._phrases = (this.profile.headline || '')
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
    this._type();
  }

  disconnectedCallback() {
    clearTimeout(this._timer);
  }

  _type() {
    const phrase = this._phrases[this._phraseIdx] || '';
    if (this._charIdx < phrase.length) {
      this.tagText += phrase.charAt(this._charIdx);
      this._charIdx += 1;
      this._timer = setTimeout(() => this._type(), this.typingSpeedMs);
    } else {
      this._timer = setTimeout(() => this._next(), this.pauseMs);
    }
  }

  _next() {
    this.tagText = '';
    this._charIdx = 0;
    this._phraseIdx = (this._phraseIdx + 1) % this._phrases.length;
    this._type();
  }
}
