import { LightningElement } from 'lwc';
import { CONTACT } from 'view/data';

const SPRITE = '/resources/assets/icons/utility-sprite/svg/symbols.svg';
const ICON = {
  'Email me': `${SPRITE}#email`,
  LinkedIn: `${SPRITE}#world`,
  GitHub: `${SPRITE}#link`
};

export default class Contact extends LightningElement {
  contact = CONTACT;

  get links() {
    return (this.contact.links || []).map((l) => ({
      ...l,
      cssClass: `slds-button slds-button_${l.variant}`,
      iconHref: ICON[l.label] || `${SPRITE}#new_window`,
      target: l.href.startsWith('mailto:') ? '_self' : '_blank'
    }));
  }
}
