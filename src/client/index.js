// Synthetic shadow MUST be imported before the LWC engine. It removes the
// native shadow boundary so the global SLDS stylesheet (linked in index.html)
// styles markup inside components. Resolved to the engine-matched version via
// the alias in webpack.custom.js.
import '@lwc/synthetic-shadow';
import { createElement } from 'lwc';
import App from 'view/app';

const app = createElement('view-app', { is: App });
// eslint-disable-next-line @lwc/lwc/no-document-query
document.querySelector('#main').appendChild(app);
