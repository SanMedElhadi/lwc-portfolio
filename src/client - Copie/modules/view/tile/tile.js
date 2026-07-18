import { LightningElement, api } from 'lwc';

export default class Tile extends LightningElement {
    @api title;
    @api labels;
    @api iconClass;
    @api icon;

    get classString() {
        return `slds-icon ${this.iconClass ? this.iconClass : ''}`;
    }
}