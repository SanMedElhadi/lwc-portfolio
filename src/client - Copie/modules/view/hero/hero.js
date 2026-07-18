import { LightningElement, api } from 'lwc';

export default class Hero extends LightningElement {
  @api profile = {};

  tagText = '';
  _timer;
  _phrases = [];
  _phraseIdx = 0;
  _charIdx = 0;
  typingSpeedMs = 90;
  pauseMs = 1600;

  get name() {
    return this.profile.name;
  }
  get status() {
    return this.profile.status;
  }
  get avatar() {
    return this.profile.avatar;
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
      cssClass: `slds-button slds-button_${c.variant} slds-m-right_x-small`
    }));
  }

  connectedCallback() {
    this._phrases = (this.profile.headline || '')
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
    this._type();
  }

  // Fix: cancel the timer chain when the component is torn down.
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
