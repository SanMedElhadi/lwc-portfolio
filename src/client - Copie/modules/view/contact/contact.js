import { LightningElement } from 'lwc';
import { CONTACT } from 'view/data';

export default class Contact extends LightningElement {
  contact = CONTACT;

  get links() {
    return (this.contact.links || []).map((l) => ({
      ...l,
      cssClass: `slds-button slds-button_${l.variant} slds-m-right_x-small`
    }));
  }
}
