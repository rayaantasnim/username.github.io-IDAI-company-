import { initStandardPage } from './app.js';

async function initHome() {
  await initStandardPage({
    jsonPaths: ['data/home.json'],
    activePage: 'Home.html'
  });

  window.addEventListener(
    'click',
    () => {
      const audio = document.getElementById('bgMusic');
      if (audio) {
        audio.muted = false;
        audio.play().catch(() => {});
      }
    },
    { once: true }
  );

  const heading = document.querySelector('.idai-heading');
  if (heading) {
    const colors = [
      '#FF4500',
      '#FFD700',
      '#00CED1',
      '#FF69B4',
      '#32CD32',
      '#8A2BE2',
      '#FF6347',
      '#1E90FF',
      '#FF00FF',
      '#00FF7F'
    ];
    let i = 0;
    setInterval(() => {
      heading.style.color = colors[i];
      heading.style.textShadow = `0 0 15px ${colors[i]}`;
      i = (i + 1) % colors.length;
    }, 2000);
  }
}

initHome().catch(console.error);
