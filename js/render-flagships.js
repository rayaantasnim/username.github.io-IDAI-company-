import { initStandardPage } from './app.js';

initStandardPage({
  jsonPaths: ['data/flagships.json'],
  activePage: 'flagships.html'
}).catch(console.error);
