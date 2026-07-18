import { LightningElement } from 'lwc';
import { PROJECTS } from 'view/data';

const SPRITE = '/resources/assets/icons/utility-sprite/svg/symbols.svg';
const BADGE_CLASS = {
  Live: 'badge-status badge-status_live',
  Production: 'badge-status badge-status_prod',
  'Case study': 'badge-status badge-status_case',
  'Open source': 'badge-status badge-status_oss'
};
const STAT_ICON = {
  star: `${SPRITE}#favorite`,
  fork: `${SPRITE}#share`,
  metric: `${SPRITE}#trending`
};

export default class Projects extends LightningElement {
  projects = PROJECTS.map((p) => ({
    ...p,
    badgeClass: BADGE_CLASS[p.badge] || BADGE_CLASS['Case study'],
    hasStats: (p.stats || []).length > 0,
    stats: (p.stats || []).map((s) => ({
      ...s,
      iconHref: STAT_ICON[s.kind] || STAT_ICON.metric
    }))
  }));
}
