import { initStandardPage } from './app.js';

initStandardPage({
  jsonPaths: ['data/infrastructure.json', 'data/governance.json'],
  activePage: 'monuments.html'
}).catch(console.error);
