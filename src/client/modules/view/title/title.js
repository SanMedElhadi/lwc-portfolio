import { LightningElement, api } from 'lwc';

export default class Title extends LightningElement {
  @api index;
  @api eyebrow;
  @api heading;
  @api accent; // 'violet' to tint the index

  get indexClass() {
    return this.accent === 'violet'
      ? 'section-index section-index_violet'
      : 'section-index';
  }
}
