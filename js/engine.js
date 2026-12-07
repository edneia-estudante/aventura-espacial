import { DIFFICULTIES } from './data.js';

export const QUESTION_SECONDS = 60;
export const QUESTIONS_PER_LEVEL = 5;

export function createState(difficulty = 'medio') {
  if (!DIFFICULTIES[difficulty]) throw new Error('Dificuldade inválida.');
  return {
    difficulty,
    screen: 'home',
    story: 0,
    level: 1,
    question: 0,
    score: 0,
    levelScores: {},
    answers: [],
    clue: 0,
    discoveredClues: Array(4).fill(null),
    feedback: null,
    won: false,
  };
}

export function currentQuestion(state) {
  return DIFFICULTIES[state.difficulty].levels[state.level][state.question];
}

export function currentClue(state) {
  return DIFFICULTIES[state.difficulty].clues[state.clue];
}

export function requiredScore(level) {
  return level === 3 ? QUESTIONS_PER_LEVEL : 4;
}

export function fuelPercent(state) {
  return Math.min(100, state.score * 20);
}

export function beginLevel(state, level) {
  if (![1, 2, 3].includes(level)) throw new Error('Nível inválido.');
  Object.assign(state, { screen: 'question', level, question: 0, score: 0, answers: [], feedback: null });
}

// A mudança imediata de tela impede que cliques repetidos contem duas vezes.
export function submitAnswer(state, choice, timedOut = false) {
  if (state.screen !== 'question') return false;
  const question = currentQuestion(state);
  const correct = !timedOut && choice === question.correctIndex;
  if (correct) state.score += 1;
  state.answers.push({ choice, correct, timedOut });
  state.feedback = { correct, timedOut, answer: question.choices[question.correctIndex] };
  state.screen = 'feedback';
  return true;
}

export function advanceQuestion(state) {
  if (state.screen !== 'feedback') return;
  if (state.question + 1 < QUESTIONS_PER_LEVEL) {
    state.question += 1;
    state.screen = 'question';
  } else {
    state.levelScores[state.level] = state.score;
    state.screen = 'level-result';
  }
}

export function continueLevel(state) {
  if (state.screen !== 'level-result') return;
  if (state.score < requiredScore(state.level)) beginLevel(state, state.level);
  else {
    state.clue = state.level - 1;
    state.screen = 'clue-question';
  }
}

export function submitClue(state, choice, timedOut = false) {
  if (state.screen !== 'clue-question') return false;
  const clue = currentClue(state);
  const correct = !timedOut && choice === clue.correctIndex;
  if (correct) state.discoveredClues[state.clue] = clue.choices[choice];
  state.feedback = { correct, timedOut };
  state.screen = 'clue-feedback';
  return true;
}

export function continueClue(state) {
  if (state.screen !== 'clue-feedback') return;
  if (!state.feedback.correct) state.screen = 'clue-question';
  else if (state.clue < 3) {
    state.story = state.clue + 4;
    state.screen = 'story';
  } else state.screen = 'clues';
}

export function portalCode(difficulty) {
  return DIFFICULTIES[difficulty].clues.map(clue => clue.choices[clue.correctIndex]).join('');
}

export function checkCode(state, code) {
  if (state.screen !== 'code' || !/^\d{4}$/.test(code)) return false;
  state.won = code === portalCode(state.difficulty);
  state.screen = 'final';
  return true;
}

export function formatTime(seconds) {
  const total = Math.max(0, Math.ceil(seconds));
  return `${String(Math.floor(total / 60)).padStart(2, '0')}:${String(total % 60).padStart(2, '0')}`;
}
