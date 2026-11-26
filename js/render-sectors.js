import { initStandardPage } from './app.js';

initStandardPage({
  jsonPaths: ['data/sectors.json'],
  activePage: 'sectors.html'
}).catch(console.error);
