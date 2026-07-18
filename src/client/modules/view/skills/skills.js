import { LightningElement } from 'lwc';
import { SKILLS, LANGUAGES } from 'view/data';

// Maps a skill name to its Devicon "plain" glyph. Names not listed here
// (Salesforce-specific skills, soft skills) render as text-only tags.
const DEVICON = {
  JavaScript: 'devicon-javascript-plain',
  TypeScript: 'devicon-typescript-plain',
  Python: 'devicon-python-plain',
  HTML: 'devicon-html5-plain',
  CSS: 'devicon-css3-plain',
  Git: 'devicon-git-plain',
  GitHub: 'devicon-github-original',
  Jest: 'devicon-jest-plain',
  Vercel: 'devicon-vercel-original',
  'Node.js': 'devicon-nodejs-plain'
};

export default class Skills extends LightningElement {
  skills = SKILLS.map((group) => ({
    ...group,
    items: group.items.map((name) => ({
      name,
      iconClass: DEVICON[name] || '',
      hasIcon: Boolean(DEVICON[name])
    }))
  }));

  languages = LANGUAGES.map((l) => ({
    ...l,
    valueClass: l.value === 'Native' ? 'lang-value_native' : 'lang-value'
  }));
}
