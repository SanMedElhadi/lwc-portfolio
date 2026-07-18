import { LightningElement, api } from 'lwc';

export default class Title extends LightningElement {
  @api title;
  @api subtitle;
  @api icon;
  @api iconClass;


  get titleClass() {
    return `slds-icon_container ${this.iconClass ? this.iconClass : ''}`;
  }
}