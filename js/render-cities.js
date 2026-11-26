import { initStandardPage } from './app.js';

initStandardPage({
  jsonPaths: ['data/cities.json'],
  activePage: 'city.html'
}).catch(console.error);
