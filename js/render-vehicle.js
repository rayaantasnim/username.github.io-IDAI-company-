import { initStandardPage } from './app.js';

initStandardPage({
  jsonPaths: ['data/vehicle.json'],
  activePage: 'vehicle.html'
}).catch(console.error);
