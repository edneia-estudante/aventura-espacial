import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, access } from 'node:fs/promises';
import vm from 'node:vm';
import { DIFFICULTIES } from '../js/data.js';
import { createState, beginLevel, currentQuestion, submitAnswer, advanceQuestion, continueLevel, submitClue, continueClue, fuelPercent, portalCode, checkCode, formatTime } from '../js/engine.js';
import { MAP_ICONS, render } from '../js/ui.js';

for (const [difficulty, content] of Object.entries(DIFFICULTIES)) {
  test(`${difficulty}: operações com uma única resposta correta`, () => {
    for (const level of [1, 3]) {
      assert.equal(content.levels[level].length, 5);
      for (const question of content.levels[level]) {
        const correct = question.choices.map((operation, index) => {
          const match = operation.match(/^(\d+) \+ (\d+)$/);
          assert.ok(match, operation);
          return Number(match[1]) + Number(match[2]) === question.target ? index : -1;
        }).filter(index => index !== -1);
        assert.deepEqual(correct, [question.correctIndex], question.prompt);
      }
    }
  });

  test(`${difficulty}: todas as coordenadas e trajetos correspondem ao mapa`, () => {
    for (const question of content.levels[2]) {
      assert.equal(new Set(question.choices).size, question.choices.length);
      for (const object of question.objects) {
        assert.match(object.at, /^[A-E][1-5]$/);
        assert.ok(MAP_ICONS[object.icon]);
      }
      const target = question.objects.find(object => object.icon === question.targetIcon);
      let expected = target.at;
      if (question.moves) {
        expected = String.fromCharCode(target.at.charCodeAt(0) + question.moves[0]) + (Number(target.at[1]) + question.moves[1]);
        assert.match(expected, /^[A-E][1-5]$/);
        if (difficulty === 'medio') expected = MAP_ICONS[question.objects.find(object => object.at === expected).icon].label.toUpperCase();
      }
      assert.equal(question.choices[question.correctIndex], expected, question.prompt);
    }
  });

  test(`${difficulty}: partida completa com quatro pistas e código final`, () => {
    const state = createState(difficulty);
    for (const level of [1, 2, 3]) {
      beginLevel(state, level);
      for (let index = 0; index < 5; index++) {
        assert.equal(state.screen, 'question');
        submitAnswer(state, currentQuestion(state).correctIndex);
        assert.equal(state.screen, 'feedback');
        advanceQuestion(state);
      }
      assert.equal(state.screen, 'level-result');
      continueLevel(state);
      assert.equal(state.screen, 'clue-question');
      assert.equal(state.clue, level - 1);
      submitClue(state, content.clues[state.clue].correctIndex);
      continueClue(state);
      assert.equal(state.screen, 'story');
      assert.equal(state.story, level + 3);
    }
    state.clue = 3;
    state.screen = 'clue-question';
    submitClue(state, content.clues[3].correctIndex);
    continueClue(state);
    assert.equal(state.screen, 'clues');
    assert.equal(state.discoveredClues.join(''), portalCode(difficulty));
    assert.equal(portalCode(difficulty), { facil: '2596', medio: '8569', dificil: '8776' }[difficulty]);
    state.screen = 'code';
    assert.equal(checkCode(state, '12'), false);
    assert.equal(state.screen, 'code');
    checkCode(state, '0000');
    assert.equal(state.won, false);
    state.screen = 'code';
    checkCode(state, portalCode(difficulty));
    assert.equal(state.won, true);
  });
}

test('derrota repete o mesmo nível e zera apenas a tentativa', () => {
  for (const level of [1, 2, 3]) {
    const state = createState();
    state.discoveredClues[0] = '8';
    beginLevel(state, level);
    for (let index = 0; index < 5; index++) { submitAnswer(state, -1, true); advanceQuestion(state); }
    continueLevel(state);
    assert.equal(state.level, level);
    assert.equal(state.screen, 'question');
    assert.equal(state.question, 0);
    assert.equal(state.score, 0);
    assert.deepEqual(state.answers, []);
    assert.equal(state.discoveredClues[0], '8');
  }
});

test('quatro acertos passam nos níveis 1 e 2; tanque exige cinco', () => {
  for (const level of [1, 2, 3]) {
    const state = createState();
    beginLevel(state, level);
    for (let index = 0; index < 5; index++) {
      submitAnswer(state, index ? currentQuestion(state).correctIndex : -1);
      advanceQuestion(state);
    }
    assert.equal(state.score, 4);
    assert.equal(fuelPercent(state), 80);
    continueLevel(state);
    assert.equal(state.screen, level === 3 ? 'question' : 'clue-question');
  }
});

test('tempo esgotado mostra feedback e avança apenas uma questão', () => {
  const state = createState();
  beginLevel(state, 1);
  submitAnswer(state, currentQuestion(state).correctIndex, true);
  assert.equal(state.screen, 'feedback');
  assert.equal(state.score, 0);
  assert.equal(state.question, 0);
  assert.equal(submitAnswer(state, 0), false);
  advanceQuestion(state);
  advanceQuestion(state);
  assert.equal(state.question, 1);
});

test('resposta duplicada não aumenta pontuação e combustível depende dos acertos', () => {
  const state = createState();
  beginLevel(state, 3);
  submitAnswer(state, 0);
  submitAnswer(state, 0);
  assert.equal(fuelPercent(state), 20);
  advanceQuestion(state);
  submitAnswer(state, -1);
  advanceQuestion(state);
  submitAnswer(state, currentQuestion(state).correctIndex);
  assert.equal(fuelPercent(state), 40);
});

test('pista errada ou expirada permite nova tentativa sem liberar o próximo nível', () => {
  const state = createState();
  for (const timedOut of [false, true]) {
    state.screen = 'clue-question';
    submitClue(state, -1, timedOut);
    assert.equal(state.screen, 'clue-feedback');
    assert.equal(state.discoveredClues[0], null);
    continueClue(state);
    assert.equal(state.screen, 'clue-question');
    assert.equal(state.clue, 0);
  }
});

test('nova partida não herda pontuação ou pistas', () => {
  const first = createState();
  first.discoveredClues[0] = '8';
  first.levelScores[1] = 5;
  const second = createState('facil');
  assert.deepEqual(second.discoveredClues, [null, null, null, null]);
  assert.deepEqual(second.levelScores, {});
});

test('cronômetro formata minutos, segundos e limite zero', () => {
  assert.equal(formatTime(60), '01:00');
  assert.equal(formatTime(59), '00:59');
  assert.equal(formatTime(9), '00:09');
  assert.equal(formatTime(-1), '00:00');
});

test('todas as telas referenciam imagens existentes e incluídas no cache offline', async () => {
  const source = await readFile(new URL('../sw.js', import.meta.url), 'utf8');
  const files = vm.runInNewContext(`${source}\nFILES`, { self: { addEventListener() {} } });
  const cached = new Set(files.map(file => file.replace(/^\.\//, '')));
  for (const file of files) await access(new URL(`../${file}`, import.meta.url));
  for (const difficulty of Object.keys(DIFFICULTIES)) {
    const state = createState(difficulty);
    const screens = [];
    for (const screen of ['home', 'difficulty', 'clues', 'code', 'final', 'credits']) { state.screen = screen; screens.push(render(state)); }
    for (let story = 0; story < 7; story++) { Object.assign(state, { screen: 'story', story }); screens.push(render(state)); }
    for (const level of [1, 2, 3]) {
      beginLevel(state, level);
      for (let index = 0; index < 5; index++) { state.question = index; state.score = index; screens.push(render(state)); }
      state.screen = 'level-result';
      for (const score of [0, 5]) { state.score = score; screens.push(render(state)); }
    }
    for (const screen of ['feedback', 'clue-feedback']) {
      state.screen = screen;
      for (const feedback of [{ correct: true }, { correct: false }, { correct: false, timedOut: true }]) { state.feedback = feedback; screens.push(render(state)); }
    }
    for (const html of screens) for (const [, path] of html.matchAll(/src="([^"]+)"/g)) {
      await access(new URL(`../${path}`, import.meta.url));
      assert.ok(cached.has(path), `Fora do cache: ${path}`);
    }
  }
});
