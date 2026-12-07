# Aventura Espacial

Jogo de Matemática para o 3º ano, com três dificuldades, três níveis e quatro pistas para abrir o portal final. Mantém as ilustrações e os sons do projeto original.

## Executar

Com Node.js 20 ou superior, abra um terminal nesta pasta e execute:

```sh
npm start
```

Acesse **http://localhost:4173**. Não é necessário instalar dependências para jogar ou executar os testes de regras. Use `Ctrl+C` para encerrar o servidor. Para outra porta, defina a variável de ambiente `PORT`.

O jogo usa módulos JavaScript: abra pelo servidor, e não por duplo clique em `index.html`. Para publicar, basta uma hospedagem estática com HTTPS; não há compilação nem servidor de aplicação.

## Organização

| Arquivo/pasta | Responsabilidade |
| --- | --- |
| `index.html` | Estrutura da página e controles gerais |
| `app.js` | Eventos, navegação entre telas e cronômetro |
| `js/data.js` | Narrativa, perguntas, alternativas, mapas e pistas |
| `js/engine.js` | Estado da partida, respostas, pontuação e progressão |
| `js/ui.js` | Renderização das telas, mapas e indicadores |
| `js/platform.js` | Som, tela cheia, instalação e registro do modo offline |
| `styles.css` | Estilos organizados por componente e tamanho de tela |
| `sw.js` | Cache das telas, scripts, imagens e sons |
| `assets/`, `sons/` | Recursos visuais e áudio usados pelo jogo |
| `scripts/serve.js` | Servidor local sem dependências |
| `tests/` | Testes das regras, conteúdo e integração no navegador |
| `backup/codigo-original.zip` | Código anterior à reorganização |
| `backup/dados-originais.json` | Perguntas originais, para consulta |

Os antigos arquivos `game-fixes`, `clue-flow`, `map-grid`, `final-clues`, `image-fit` e `grid-fix` foram incorporados aos módulos acima. Não há mais substituições de funções globais ou vários tratadores competindo pela mesma ação. Os arquivos de mídia originais da raiz e `assets.zip` foram preservados; a aplicação usa `assets/` e `sons/`.

## Regras

- Cada questão e pista tem 60 segundos. Ao esgotar o prazo, aparece uma tela de feedback antes de continuar.
- Central de energia e mapa estelar: pelo menos 4 acertos em 5 questões.
- Tanque: cada acerto recupera 20%; são necessários 5 acertos para atingir os 100% descritos na missão.
- Uma derrota repete o mesmo nível, zerando a tentativa e preservando as pistas anteriores.
- As três primeiras pistas aparecem após os respectivos níveis. A quarta vem após a narrativa do portal. Uma pista errada pode ser tentada novamente.
- O código final aceita apenas quatro dígitos, com avanço automático entre campos, colagem e envio por Enter. Um erro permite consultar as pistas e tentar outro código.
- O mapa usa linhas A–E de cima para baixo e colunas 1–5 da esquerda para a direita. Seus objetos e respostas são definidos juntos em `js/data.js`.
- As partidas ficam em memória; recarregar a página reinicia o jogo. Apenas a preferência de som é salva.

## Alterar perguntas

Edite `js/data.js`. Cada pergunta possui `prompt`, `choices` e `correctIndex` (começando em zero). Questões de operações também têm `target`; mapas têm `objects`, com `icon` e `at`. Nas questões de deslocamento, `moves` registra o deslocamento líquido em linhas e colunas.

As pistas usam o mesmo formato. O código final é derivado das quatro respostas, evitando manter uma segunda cópia que possa divergir. Execute `npm test` depois de alterar o conteúdo.

## Validação

```sh
npm test
```

Os 17 testes verificam respostas únicas, coerência dos mapas, partidas completas nas três dificuldades, repetição após derrota, pontuação, combustível, tempo esgotado, pistas, reinício, código e existência dos recursos no cache offline.

Para os testes em navegador real, instale a dependência de desenvolvimento e o Chromium uma vez:

```sh
npm install
npx playwright install chromium
npm run test:browser
```

O teste de navegador inicia e encerra seu próprio servidor na porta 4189. Percorre as três dificuldades e verifica tempo esgotado, erros, novas tentativas, colagem do código, teclado, som, tela cheia, carregamento offline e larguras de celular. As capturas ficam em `test-results/`.

Opcionalmente, `BROWSER_CHANNEL=chrome` usa o Chrome instalado. Em PowerShell, defina com `$env:BROWSER_CHANNEL='chrome'`. `PLAYWRIGHT_MODULE` permite indicar um `index.mjs` de uma instalação existente do Playwright.

## Modo offline e atualizações

Em HTTPS ou localhost, o navegador prepara o cache completo na primeira visita. Aguarde esse carregamento antes de desconectar. O botão de instalação aparece quando o navegador oferece essa opção; também é possível usar o menu do navegador.

Ao publicar alterações, incremente a versão de `CACHE` em `sw.js` e atualize `FILES` caso adicione recursos. Uma atualização assume o controle depois que as abas da versão anterior forem fechadas e o jogo for reaberto. Apenas caches com o prefixo do jogo são removidos. Uma imagem ausente nunca recebe HTML como resposta de fallback.
