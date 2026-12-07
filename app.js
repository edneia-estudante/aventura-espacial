import { DIFFICULTIES } from './js/data.js';
import { createState, beginLevel, submitAnswer, advanceQuestion, continueLevel, submitClue, continueClue, checkCode, formatTime, requiredScore, QUESTION_SECONDS } from './js/engine.js';
import { render } from './js/ui.js';
import { setupPlatform } from './js/platform.js';

const game = document.querySelector('#game');
const platform = setupPlatform();
let state = createState();
let timer = null;
let deadline = 0;

function stopTimer() {
  clearInterval(timer);
  timer = null;
}

function playFeedback() {
  platform.play(state.feedback.timedOut ? 'tempo-esgotado' : state.feedback.correct ? 'acerto' : 'erro');
}

function updateTimer() {
  if (!['question', 'clue-question'].includes(state.screen)) return;
  const remaining = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
  const label = document.querySelector('#timer');
  label.textContent = `⏱ ${formatTime(remaining)}`;
  label.classList.toggle('urgent', remaining <= 10);
  if (remaining === 0) {
    if (state.screen === 'question') submitAnswer(state, -1, true);
    else submitClue(state, -1, true);
    playFeedback();
    showScreen();
  }
}

function showScreen() {
  stopTimer();
  game.innerHTML = render(state);
  if (state.screen !== 'home') game.querySelector('h1')?.focus({ preventScroll: true });
  if (['question', 'clue-question'].includes(state.screen)) {
    deadline = Date.now() + QUESTION_SECONDS * 1000;
    updateTimer();
    timer = setInterval(updateTimer, 250);
  }
  if (state.screen === 'code') game.querySelector('[data-digit]')?.focus({ preventScroll: true });
}

const actions = {
  start() { state.screen = 'difficulty'; },
  restart() { state = createState(); state.screen = 'difficulty'; },
  'next-story'() {
    if (state.screen !== 'story') return;
    if (state.story < 3) state.story += 1;
    else if (state.story < 6) beginLevel(state, state.story - 2);
    else { state.clue = 3; state.screen = 'clue-question'; }
  },
  'feedback-next'() {
    advanceQuestion(state);
    if (state.screen === 'level-result') platform.play(state.score >= requiredScore(state.level) ? 'vitoria' : 'derrota');
  },
  'result-next'() { continueLevel(state); },
  'clue-next'() { continueClue(state); },
  code() { state.screen = 'code'; },
  clues() { state.screen = 'clues'; },
  credits() { if (state.won) state.screen = 'credits'; },
};

game.addEventListener('click', event => {
  const button = event.target.closest('button');
  if (!button || !game.contains(button)) return;
  const { answer, clueAnswer, difficulty, action } = button.dataset;
  if (answer !== undefined || clueAnswer !== undefined) {
    // Verifica o prazo no clique também, caso a aba tenha ficado em segundo plano.
    if (Date.now() >= deadline) { updateTimer(); return; }
    const accepted = answer !== undefined ? submitAnswer(state, Number(answer)) : submitClue(state, Number(clueAnswer));
    if (!accepted) return;
    playFeedback();
  } else if (difficulty && DIFFICULTIES[difficulty]) {
    state = createState(difficulty);
    state.screen = 'story';
  } else if (actions[action]) actions[action]();
  else return;
  showScreen();
});

game.addEventListener('submit', event => {
  if (event.target.id !== 'code-form') return;
  event.preventDefault();
  const code = [...game.querySelectorAll('[data-digit]')].map(input => input.value).join('');
  if (!checkCode(state, code)) {
    document.querySelector('#code-error').textContent = 'Preencha os quatro dígitos usando números de 0 a 9.';
    return;
  }
  platform.play(state.won ? 'vitoria' : 'derrota');
  showScreen();
});

game.addEventListener('input', event => {
  const input = event.target.closest('[data-digit]');
  if (!input) return;
  input.value = input.value.replace(/\D/g, '').slice(-1);
  if (input.value) game.querySelector(`[data-digit="${Number(input.dataset.digit) + 1}"]`)?.focus();
});

game.addEventListener('paste', event => {
  const input = event.target.closest('[data-digit]');
  if (!input) return;
  const digits = event.clipboardData.getData('text').replace(/\D/g, '');
  if (!digits) return;
  event.preventDefault();
  const inputs = [...game.querySelectorAll('[data-digit]')];
  const start = Number(input.dataset.digit);
  for (let index = start; index < inputs.length && index - start < digits.length; index++) inputs[index].value = digits[index - start];
  inputs[Math.min(3, start + digits.length)].focus();
});

game.addEventListener('keydown', event => {
  const input = event.target.closest('[data-digit]');
  if (!input) return;
  const index = Number(input.dataset.digit);
  const offset = event.key === 'ArrowLeft' || (event.key === 'Backspace' && !input.value) ? -1 : event.key === 'ArrowRight' ? 1 : 0;
  if (offset) { event.preventDefault(); game.querySelector(`[data-digit="${index + offset}"]`)?.focus(); }
});

document.addEventListener('visibilitychange', () => { if (!document.hidden && timer) updateTimer(); });
window.addEventListener('pagehide', stopTimer);
window.addEventListener('pageshow', event => {
  if (event.persisted && ['question', 'clue-question'].includes(state.screen)) {
    updateTimer();
    if (['question', 'clue-question'].includes(state.screen)) timer = setInterval(updateTimer, 250);
  }
});
showScreen();
