import { initStandardPage } from './app.js';

initStandardPage({
  jsonPaths: ['data/transport.json'],
  activePage: 'Transportation System.html'
}).catch(console.error);
