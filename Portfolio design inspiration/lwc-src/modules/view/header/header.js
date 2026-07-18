import { LightningElement, api } from 'lwc';

export default class Header extends LightningElement {
  @api name;
  @api navItems;

  get initials() {
    return (this.name || '')
      .split(' ')
      .filter(Boolean)
      .slice(0, 2)
      .map((w) => w.charAt(0).toUpperCase())
      .join('');
  }
}
