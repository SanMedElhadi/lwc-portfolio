import { LightningElement } from 'lwc';
import { SKILLS, LANGUAGES } from 'view/data';

export default class Skills extends LightningElement {
  skills = SKILLS;
  languages = LANGUAGES.map((l) => ({
    ...l,
    valueClass: l.value === 'Native' ? 'lang-value_native' : 'lang-value'
  }));
}
