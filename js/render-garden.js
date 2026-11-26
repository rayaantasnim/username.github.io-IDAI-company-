import { initStandardPage } from './app.js';

initStandardPage({
  jsonPaths: ['data/garden.json'],
  activePage: 'Garden.html'
}).catch(console.error);
