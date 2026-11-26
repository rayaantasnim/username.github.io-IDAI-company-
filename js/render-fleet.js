import { initStandardPage } from './app.js';

initStandardPage({
  jsonPaths: ['data/fleet.json'],
  activePage: 'fleet.html'
}).catch(console.error);
