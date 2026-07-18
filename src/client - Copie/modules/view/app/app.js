import { LightningElement } from 'lwc';
import { PROFILE, NAV } from 'view/data';

export default class App extends LightningElement {
  profile = PROFILE;
  nav = NAV;
  year = new Date().getFullYear();

  get name() {
    return this.profile.name;
  }
}
