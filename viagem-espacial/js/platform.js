// Recursos opcionais do navegador; falhas aqui não interrompem a partida.
export function setupPlatform() {
  const music = document.querySelector('#music');
  const effects = document.querySelector('#effects');
  const soundButton = document.querySelector('#sound-toggle');
  const fullscreenButton = document.querySelector('#fullscreen-toggle');
  const installButton = document.querySelector('#install-button');
  const status = document.querySelector('#app-status');
  let sound = true;
  let pendingInstall = null;
  try { sound = localStorage.getItem('aventura-espacial-sound') !== 'off'; } catch { /* Armazenamento opcional. */ }
  music.volume = 0.22;

  function updateSound() {
    soundButton.textContent = sound ? '🔊' : '🔇';
    soundButton.setAttribute('aria-pressed', String(sound));
    soundButton.setAttribute('aria-label', sound ? 'Desligar sons' : 'Ligar sons');
  }
  function startMusic() {
    if (sound && document.visibilityState !== 'hidden') music.play().catch(() => {});
  }
  soundButton.addEventListener('click', () => {
    sound = !sound;
    try { localStorage.setItem('aventura-espacial-sound', sound ? 'on' : 'off'); } catch { /* Armazenamento opcional. */ }
    if (sound) startMusic();
    else { music.pause(); effects.pause(); }
    updateSound();
  });
  updateSound();
  document.querySelector('#game').addEventListener('click', startMusic);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) { music.pause(); effects.pause(); }
    else startMusic();
  });

  fullscreenButton.hidden = !document.fullscreenEnabled;
  fullscreenButton.addEventListener('click', async () => {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else await document.documentElement.requestFullscreen();
    } catch { status.textContent = 'Tela cheia indisponível neste navegador.'; }
  });
  document.addEventListener('fullscreenchange', () => {
    const active = Boolean(document.fullscreenElement);
    fullscreenButton.setAttribute('aria-pressed', String(active));
    fullscreenButton.setAttribute('aria-label', active ? 'Sair da tela cheia' : 'Ativar tela cheia');
  });
  window.addEventListener('beforeinstallprompt', event => {
    event.preventDefault();
    pendingInstall = event;
    installButton.hidden = false;
  });
  installButton.addEventListener('click', async () => {
    if (!pendingInstall) return;
    const prompt = pendingInstall;
    pendingInstall = null;
    installButton.hidden = true;
    try { await prompt.prompt(); await prompt.userChoice; }
    catch { status.textContent = 'Use o menu do navegador para instalar o jogo.'; }
  });
  window.addEventListener('appinstalled', () => { pendingInstall = null; installButton.hidden = true; });
  if ('serviceWorker' in navigator && window.isSecureContext) {
    navigator.serviceWorker.register('./sw.js').catch(() => {
      status.textContent = 'O jogo está disponível online. O modo offline não pôde ser preparado.';
    });
  }
  return {
    play(name) {
      if (!sound) return;
      effects.src = `sons/${name}.mp3`;
      effects.play().catch(() => {});
    },
  };
}
