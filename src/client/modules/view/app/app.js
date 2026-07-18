import { LightningElement } from 'lwc';
import { PROFILE, NAV, CLIENTS } from 'view/data';

export default class App extends LightningElement {
  profile = PROFILE;
  nav = NAV;
  clients = CLIENTS;
  year = new Date().getFullYear();

  get name() {
    return this.profile.name;
  }

  get initials() {
    return (this.profile.name || '')
      .split(' ')
      .filter(Boolean)
      .slice(0, 2)
      .map((w) => w.charAt(0).toUpperCase())
      .join('');
  }
}
