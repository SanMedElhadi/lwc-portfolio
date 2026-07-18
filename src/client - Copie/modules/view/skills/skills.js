import { LightningElement } from 'lwc';
import { SKILLS, LANGUAGES } from 'view/data';

export default class Skills extends LightningElement {
  skills = SKILLS;
  languages = LANGUAGES;
}
