import { DIFFICULTIES, LEVEL_NAMES, STORY_PAGES } from './data.js';
import { currentClue, currentQuestion, fuelPercent, requiredScore } from './engine.js';

export const MAP_ICONS = {
  sun: { file: 'mapa-sol.png', label: 'Sol' },
  star: { file: 'mapa-estrela.png', label: 'Estrela' },
  alpha: { file: 'mapa-estrela-alfa.png', label: 'Estrela-alfa' },
  asteroid: { file: 'mapa-asteroide.png', label: 'Asteroide' },
  astronaut: { file: 'mapa-astronauta.svg', label: 'Astronauta' },
  moon: { file: 'mapa-lua.png', label: 'Lua' },
};

export function picture(name) {
  return `<div class="visual image-visual"><img src="assets/telas-e-narrativa/${name}.webp" alt=""></div>`;
}

function action(label, name, secondary = false) {
  return `<button class="action${secondary ? ' secondary' : ''}" type="button" data-action="${name}">${label} →</button>`;
}

function layout(left, right, className = '') {
  return `<section class="screen ${className}">${left}<div class="copy">${right}</div></section>`;
}

function title(label, heading) {
  return `<span class="eyebrow">${label}</span><h1 tabindex="-1">${heading}</h1>`;
}

function choices(item, attribute) {
  return `<div class="options">${item.choices.map((choice, index) => `<button class="option" type="button" ${attribute}="${index}"><span class="option-letter" aria-hidden="true">${String.fromCharCode(65 + index)}</span>${choice}</button>`).join('')}</div>`;
}

export function renderGrid(question) {
  const descriptions = question.objects.map(({ icon, at }) => `${MAP_ICONS[icon].label} em ${at}`).join('; ');
  let cells = '<span aria-hidden="true"></span>';
  for (let col = 1; col <= 5; col++) cells += `<span class="collabel">${col}</span>`;
  for (const row of 'ABCDE') {
    cells += `<span class="rowlabel">${row}</span>`;
    for (let col = 1; col <= 5; col++) {
      const objects = question.objects.filter(object => object.at === `${row}${col}`);
      cells += `<div class="cell${objects.length ? ' marked' : ''}">${objects.map(({ icon }) => `<img class="map-icon" src="assets/icones-malha-quadriculada-e-mapa/${MAP_ICONS[icon].file}" alt="">`).join('')}</div>`;
    }
  }
  return `<div class="grid-board" role="img" aria-label="Mapa com linhas A a E, de cima para baixo, e colunas 1 a 5, da esquerda para a direita. ${descriptions}.">${cells}</div>`;
}

function energyPanel(state, question) {
  const lights = ['coral.png', 'amarela.png', 'verde.svg', 'azul.svg'];
  const lamps = lights.map((file, index) => `<img class="panel-led" src="assets/componentes-interface/${state.score > index ? 'luz-acesa-' + file : 'luz-apagada.svg'}" alt="Luz ${index + 1} ${state.score > index ? 'acesa' : 'apagada'}">`);
  return `${picture('narrativa-4')}<div class="panel-number">${lamps.slice(0, 2).join('')}<strong>${question.target}</strong>${lamps.slice(2).join('')}</div>`;
}

function fuelGauge(state) {
  const value = fuelPercent(state);
  return `${picture('narrativa-6')}<div class="fuel-status"><label for="fuel">Combustível: <strong>${value}%</strong></label><progress id="fuel" max="100" value="${value}">${value}%</progress></div>`;
}

function questionScreen(state) {
  const item = currentQuestion(state);
  const visual = state.level === 1 ? energyPanel(state, item) : state.level === 2 ? renderGrid(item) : fuelGauge(state);
  return layout(`<div class="question-visual">${visual}<div class="timer" id="timer" role="timer" aria-live="off">⏱ 01:00</div></div>`,
    `${title(`Nível ${state.level} • ${LEVEL_NAMES[state.level - 1]}`, item.prompt)}
    <p class="question-count">${DIFFICULTIES[state.difficulty].name} • Questão ${state.question + 1} de 5 • Acertos: ${state.score}</p>
    ${choices(item, 'data-answer')}<p class="hint">${state.level === 3 ? 'Cada acerto recupera 20% de combustível. Complete 100% para seguir.' : 'Acerte pelo menos 4 de 5 questões para seguir.'}</p>`, 'question-layout');
}

function feedbackScreen(state, isClue) {
  const { correct, timedOut, answer } = state.feedback;
  const heading = timedOut ? 'TEMPO ESGOTADO' : correct ? isClue ? 'PISTA DESCOBERTA!' : 'MUITO BEM!' : 'VAMOS APRENDER!';
  let message = correct ? 'Resposta correta! A missão está avançando.' : isClue ? 'Observem a pista com atenção e tentem novamente.' : `A resposta correta é <strong>${answer}</strong>. Continuem a missão!`;
  if (isClue && correct) message = `O ${state.clue + 1}º número do código é <strong>${state.discoveredClues[state.clue]}</strong>. Pista guardada!`;
  if (timedOut) message = `O tempo acabou. ${message}`;
  return layout(picture(timedOut ? 'tempo-esgotado' : correct ? 'acerto' : 'erro'), `${title(isClue ? `Pista ${state.clue + 1} de 4` : `Questão ${state.question + 1} de 5`, heading)}<p class="lead">${message}</p>${action(isClue && !correct ? 'TENTAR NOVAMENTE' : 'CONTINUAR', isClue ? 'clue-next' : 'feedback-next')}`);
}

export function render(state) {
  switch (state.screen) {
    case 'home':
      return layout(picture('tela-inicial'), `${title('Missão especial • Academia Estelar', 'VIAGEM<br>ESPACIAL')}<p class="lead">Uma aventura de Matemática para salvar a nave e chegar a Marte.</p>${action('COMEÇAR', 'start')}`);
    case 'difficulty':
      return layout(picture('tela-inicial'), `${title('Academia Estelar', 'ESCOLHA O NÍVEL')}<p class="lead">Selecione o desafio ideal para sua missão.</p><div class="difficulty-options">${Object.entries(DIFFICULTIES).map(([key, item]) => `<button class="action${key === 'medio' ? '' : ' secondary'}" type="button" data-difficulty="${key}">${item.name.toUpperCase()}</button>`).join('')}</div>`);
    case 'story': {
      const story = STORY_PAGES[state.story];
      const label = state.story < 3 ? 'A missão começa' : state.story < 6 ? `Nível ${state.story - 2} • ${LEVEL_NAMES[state.story - 3]}` : 'Desafio final';
      return layout(picture(story.image), `${title(label, state.story < 3 ? 'NOSSA MISSÃO' : state.story < 6 ? LEVEL_NAMES[state.story - 3] : 'O PORTAL MISTERIOSO')}<p class="lead">${story.text}</p>${action(state.story < 3 ? 'CONTINUAR' : 'INICIAR DESAFIO', 'next-story')}`);
    }
    case 'question': return questionScreen(state);
    case 'feedback': return feedbackScreen(state, false);
    case 'clue-feedback': return feedbackScreen(state, true);
    case 'level-result': {
      const win = state.score >= requiredScore(state.level);
      const progress = state.level === 3 ? ` Combustível: ${fuelPercent(state)}%.` : '';
      return layout(picture(`nivel-${state.level}-${win ? 'vitoria' : 'derrota'}`), `${title(`Resultado do nível ${state.level}`, win ? 'MISSÃO CONCLUÍDA!' : 'VAMOS TENTAR DE NOVO!')}<p class="lead">Pontuação: ${state.score}/5.${progress}</p><p>${win ? 'Vocês desbloquearam uma pista para abrir o portal.' : `É preciso acertar ${requiredScore(state.level)} de 5 questões. Vamos repetir este nível.`}</p>${action(win ? 'DESCOBRIR PISTA' : 'TENTAR NOVAMENTE', 'result-next')}`);
    }
    case 'clue-question': {
      const clue = currentClue(state);
      return layout(`<div class="question-visual">${picture('pistas')}<div class="timer" id="timer" role="timer" aria-live="off">⏱ 01:00</div></div>`, `${title(`Pista ${state.clue + 1} de 4 • Desafio final`, clue.prompt)}${choices(clue, 'data-clue-answer')}`, 'question-layout');
    }
    case 'clues':
      return layout(picture('pistas'), `${title('Desafio final', 'QUATRO PISTAS')}<ol class="clues">${DIFFICULTIES[state.difficulty].clues.map((clue, index) => `<li>${clue.prompt}<strong>Número descoberto: ${state.discoveredClues[index] ?? '?'}</strong></li>`).join('')}</ol>${action('DIGITAR O CÓDIGO', 'code')}`);
    case 'code':
      return layout(picture('desafio-final'), `${title('Desafio final', 'CÓDIGO DA SAÍDA')}<p class="lead">Digite os quatro números na ordem das pistas.</p><form id="code-form"><div class="code-inputs">${[0, 1, 2, 3].map(index => `<input type="text" inputmode="numeric" pattern="[0-9]" maxlength="1" required autocomplete="off" aria-label="Dígito ${index + 1}" data-digit="${index}">`).join('')}</div><p id="code-error" class="form-error" role="alert"></p><button class="action" type="submit">ABRIR PORTAL →</button></form>${action('REVER PISTAS', 'clues', true)}`);
    case 'final':
      return layout(picture(state.won ? 'vitoria-final' : 'derrota-final'), `${title(state.won ? 'Marte, aqui vamos nós!' : 'A missão continua!', state.won ? 'NAVE LIBERTADA!' : 'TENTEM NOVAMENTE')}<p class="lead">${state.won ? 'Vocês encontraram o caminho e concluíram a missão.' : 'O código não abriu o portal. Confiram as pistas e tentem mais uma vez.'}</p>${state.won ? action('VER RESULTADO', 'credits') : action('TENTAR OUTRO CÓDIGO', 'code') + action('REVER PISTAS', 'clues', true)}`);
    case 'credits':
      return layout(picture('creditos'), `${title('Fim da missão', 'OBRIGADO, CADETES!')}<p class="lead">Uma aventura para aprender Matemática e trabalhar em equipe.</p><ul class="scores">${LEVEL_NAMES.map((name, index) => `<li>${name}: <strong>${state.levelScores[index + 1] ?? 0}/5</strong></li>`).join('')}</ul>${action('JOGAR NOVAMENTE', 'restart')}`);
    default: throw new Error(`Tela desconhecida: ${state.screen}`);
  }
}
