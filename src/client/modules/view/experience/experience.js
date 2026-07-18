import { LightningElement } from 'lwc';
import { EXPERIENCE, FEATURED } from 'view/data';

const LOGO_STYLE = {
  Levio: 'background:#0250d9;color:#dbe7ff;',
  Soljit: 'background:#2e2e2e;color:#c9c9c9;'
};

export default class Experience extends LightningElement {
  experience = EXPERIENCE.map((j) => ({
    ...j,
    logo: (j.company || '').slice(0, 2),
    logoStyle: LOGO_STYLE[j.company] || 'background:#2e2e2e;color:#c9c9c9;',
    companyLine: `${j.company} · ${j.location}`,
    hasStats: (j.stats || []).length > 0,
    hasHighlights: (j.highlights || []).length > 0
  }));

  featured = FEATURED;
}
