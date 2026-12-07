// Integração em navegador real. Execute com npm run test:browser após instalar Playwright.
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { mkdir } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
import { DIFFICULTIES } from '../js/data.js';
import { portalCode } from '../js/engine.js';

const { chromium } = await import(process.env.PLAYWRIGHT_MODULE ? pathToFileURL(process.env.PLAYWRIGHT_MODULE).href : 'playwright');
const server = spawn(process.execPath, ['scripts/serve.js'], { env: { ...process.env, PORT: '4189' }, stdio: ['ignore', 'pipe', 'pipe'], windowsHide: true });
let browser;
const issues = [];
try {
  await new Promise((resolve, reject) => {
    server.stdout.once('data', resolve);
    server.once('error', reject);
    server.once('exit', code => reject(new Error(`Servidor encerrou: ${code}`)));
  });
  browser = await chromium.launch({ headless: true, ...(process.env.BROWSER_CHANNEL ? { channel: process.env.BROWSER_CHANNEL } : {}) });
  const context = await browser.newContext({ viewport: { width: 1280, height: 800 }, reducedMotion: 'reduce' });
  const page = await context.newPage();
  page.on('pageerror', error => issues.push(error.message));
  page.on('response', response => { if (response.status() >= 400) issues.push(`${response.status()}: ${response.url()}`); });
  page.on('console', message => { if (message.type() === 'error') issues.push(message.text()); });
  await page.goto('http://localhost:4189');
  await page.clock.install();
  await mkdir('test-results', { recursive: true });

  async function click(action) { await page.locator(`[data-action="${action}"]`).click(); }
  async function heading(text) { await page.getByRole('heading', { name: text, exact: true }).waitFor(); }
  async function verifyScreen() {
    await page.waitForFunction(() => [...document.querySelectorAll('#game img')].every(img => img.complete && img.naturalWidth > 0));
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'Conteúdo ultrapassou a largura da tela');
  }
  async function start(difficulty) {
    await page.locator(`[data-difficulty="${difficulty}"]`).click();
    for (let index = 0; index < 4; index++) await click('next-story');
    assert.equal(await page.locator('#timer').innerText(), '⏱ 01:00');
  }
  async function answerClue(difficulty, index) {
    await page.locator(`[data-clue-answer="${DIFFICULTIES[difficulty].clues[index].correctIndex}"]`).click();
    await heading('PISTA DESCOBERTA!');
    await click('clue-next');
  }

  await heading('VIAGEM ESPACIAL');
  await verifyScreen();
  await page.screenshot({ path: 'test-results/inicio-desktop.png', fullPage: true });
  await page.locator('#sound-toggle').click();
  assert.equal(await page.locator('#sound-toggle').getAttribute('aria-pressed'), 'false');
  assert.ok(await page.locator('#music').evaluate(audio => audio.paused));
  if (await page.locator('#fullscreen-toggle').isVisible()) {
    await page.locator('#fullscreen-toggle').click();
    await page.waitForFunction(() => Boolean(document.fullscreenElement));
    await page.locator('#fullscreen-toggle').click();
    await page.waitForFunction(() => !document.fullscreenElement);
  }
  await click('start');

  for (const difficulty of Object.keys(DIFFICULTIES)) {
    await start(difficulty);
    if (difficulty === 'facil') {
      // Expiração deve parar no feedback, mesmo com mais tempo transcorrido.
      await page.clock.fastForward(61000);
      await heading('TEMPO ESGOTADO');
      await page.clock.fastForward(120000);
      await heading('TEMPO ESGOTADO');
      await click('feedback-next');
      assert.match(await page.locator('.question-count').innerText(), /Questão 2 de 5/);
      for (let index = 1; index < 5; index++) {
        const wrong = (DIFFICULTIES.facil.levels[1][index].correctIndex + 1) % 4;
        await page.locator(`[data-answer="${wrong}"]`).click();
        await click('feedback-next');
      }
      await heading('VAMOS TENTAR DE NOVO!');
      await click('result-next');
      assert.match(await page.locator('.question-count').innerText(), /Questão 1 de 5 • Acertos: 0/);
      assert.match(await page.locator('.eyebrow').innerText(), /NÍVEL 1/i);
    }
    for (const level of [1, 2, 3]) {
      if (level > 1) await click('next-story');
      for (let index = 0; index < 5; index++) {
        await verifyScreen();
        if (level === 2) assert.equal(await page.locator('.cell').count(), 25);
        if (level === 3) assert.equal(await page.locator('#fuel').getAttribute('value'), String(index * 20));
        if (difficulty === 'medio' && level === 2 && index === 0) {
          await page.screenshot({ path: 'test-results/mapa-desktop.png', fullPage: true });
          for (const viewport of [{ width: 390, height: 844 }, { width: 320, height: 568 }, { width: 844, height: 390 }]) {
            await page.setViewportSize(viewport);
            await verifyScreen();
          }
          await page.setViewportSize({ width: 390, height: 844 });
          await page.screenshot({ path: 'test-results/mapa-celular.png', fullPage: true });
          await page.setViewportSize({ width: 1280, height: 800 });
        }
        await page.locator(`[data-answer="${DIFFICULTIES[difficulty].levels[level][index].correctIndex}"]`).click();
        await heading('MUITO BEM!');
        await verifyScreen();
        await click('feedback-next');
      }
      await heading('MISSÃO CONCLUÍDA!');
      await verifyScreen();
      await click('result-next');
      if (difficulty === 'facil' && level === 1) {
        await page.locator('[data-clue-answer="1"]').click();
        await heading('VAMOS APRENDER!');
        await click('clue-next');
        await page.clock.fastForward(61000);
        await heading('TEMPO ESGOTADO');
        await click('clue-next');
      }
      await answerClue(difficulty, level - 1);
    }
    await click('next-story');
    await answerClue(difficulty, 3);
    await heading('QUATRO PISTAS');
    await verifyScreen();
    await click('code');
    await page.locator('[data-digit="0"]').fill('x');
    assert.equal(await page.locator('[data-digit="0"]').inputValue(), '');
    await page.locator('[type="submit"]').click();
    await heading('CÓDIGO DA SAÍDA');
    for (const input of await page.locator('[data-digit]').all()) await input.fill('0');
    await page.locator('[data-digit="3"]').press('Enter');
    await heading('TENTEM NOVAMENTE');
    await verifyScreen();
    await click('clues');
    await heading('QUATRO PISTAS');
    await click('code');
    // A colagem é disparada com um DataTransfer real para testar os quatro campos.
    await page.locator('[data-digit="0"]').evaluate((input, code) => {
      const data = new DataTransfer();
      data.setData('text', code);
      input.dispatchEvent(new ClipboardEvent('paste', { clipboardData: data, bubbles: true, cancelable: true }));
    }, portalCode(difficulty));
    assert.deepEqual(await page.locator('[data-digit]').evaluateAll(inputs => inputs.map(input => input.value)), portalCode(difficulty).split(''));
    await page.locator('[data-digit="3"]').press('Enter');
    await heading('NAVE LIBERTADA!');
    await click('credits');
    await heading('OBRIGADO, CADETES!');
    await verifyScreen();
    assert.equal(await page.locator('.scores strong').allTextContents().then(values => values.join(',')), '5/5,5/5,5/5');
    await click('restart');
    await heading('ESCOLHA O NÍVEL');
    console.log(`Partida completa: ${difficulty}`);
  }

  // O cache deve conter todas as telas antes de qualquer partida offline.
  await page.evaluate(() => navigator.serviceWorker.ready);
  await context.setOffline(true);
  await page.reload();
  await heading('VIAGEM ESPACIAL');
  await verifyScreen();
  assert.equal(await page.locator('#sound-toggle').getAttribute('aria-pressed'), 'false');
  await click('start');
  await start('dificil');
  await verifyScreen();
  console.log('Modo offline, persistência do som, tela cheia, celular, erros e cronômetro: OK');
  assert.deepEqual(issues, [], 'Erros no navegador');
} finally {
  await browser?.close();
  server.kill();
}
