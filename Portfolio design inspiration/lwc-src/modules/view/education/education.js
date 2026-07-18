import { LightningElement } from 'lwc';
import { EDUCATION } from 'view/data';

export default class Education extends LightningElement {
  education = EDUCATION.map((e) => ({
    ...e,
    meta: `${e.issuer} · ${e.date}`
  }));
}
