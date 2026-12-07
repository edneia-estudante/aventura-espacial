// Conteúdo pedagógico. Índices de respostas começam em zero.
export const STORY_PAGES = [
  {
    "image": "narrativa-1",
    "text": "Vocês são jovens cadetes da Academia Estelar, enviados para explorar o planeta Marte."
  },
  {
    "image": "narrativa-2",
    "text": "Durante a viagem, um campo magnético misterioso desvia a nave, deixando a tripulação presa em uma enorme nebulosa."
  },
  {
    "image": "narrativa-3",
    "text": "Agora vocês têm que encarar altos desafios para consertar a nave, escapar da nebulosa e continuar a missão."
  },
  {
    "image": "narrativa-4",
    "text": "Quando a nave é sugada pelo campo magnético, a central de energia é danificada. É preciso consertá-la, descobrindo qual das operações abaixo tem como resultado o número mostrado."
  },
  {
    "image": "narrativa-5",
    "text": "O mapa estelar foi danificado pelo campo magnético. É preciso reconstruí-lo, encontrando as estrelas perdidas."
  },
  {
    "image": "narrativa-6",
    "text": "O tanque de combustível foi avariado. É preciso acertar as operações que recuperam o combustível, deixando o tanque 100% cheio."
  },
  {
    "image": "narrativa-7",
    "text": "A saída da nebulosa aparece, através de um portal misterioso que está trancado por códigos numéricos. Resolva os enigmas, junte as pistas e descubra o código."
  }
];

export const DIFFICULTIES = {
  "facil": {
    "name": "Fácil",
    "levels": {
      "1": [
        {
          "prompt": "Qual operação tem como resultado 8?",
          "choices": [
            "4 + 4",
            "6 + 3",
            "5 + 1",
            "8 + 2"
          ],
          "correctIndex": 0,
          "target": 8
        },
        {
          "prompt": "Qual operação tem como resultado 10?",
          "choices": [
            "4 + 5",
            "6 + 2",
            "5 + 3",
            "8 + 2"
          ],
          "correctIndex": 3,
          "target": 10
        },
        {
          "prompt": "Qual operação tem como resultado 6?",
          "choices": [
            "4 + 5",
            "6 + 3",
            "5 + 1",
            "8 + 1"
          ],
          "correctIndex": 2,
          "target": 6
        },
        {
          "prompt": "Qual operação tem como resultado 5?",
          "choices": [
            "2 + 4",
            "4 + 3",
            "3 + 2",
            "5 + 1"
          ],
          "correctIndex": 2,
          "target": 5
        },
        {
          "prompt": "Qual operação tem como resultado 9?",
          "choices": [
            "7 + 1",
            "1 + 8",
            "3 + 3",
            "6 + 2"
          ],
          "correctIndex": 1,
          "target": 9
        }
      ],
      "2": [
        {
          "prompt": "Qual é a posição do sol?",
          "choices": [
            "D1",
            "E3",
            "C2",
            "E4"
          ],
          "correctIndex": 3,
          "objects": [
            {
              "icon": "sun",
              "at": "E4"
            }
          ],
          "targetIcon": "sun"
        },
        {
          "prompt": "Qual é a localização da estrela?",
          "choices": [
            "A1",
            "D5",
            "B2",
            "C3"
          ],
          "correctIndex": 2,
          "objects": [
            {
              "icon": "star",
              "at": "B2"
            }
          ],
          "targetIcon": "star"
        },
        {
          "prompt": "Onde está o asteroide?",
          "choices": [
            "A4",
            "D5",
            "B4",
            "C2"
          ],
          "correctIndex": 0,
          "objects": [
            {
              "icon": "asteroid",
              "at": "A4"
            }
          ],
          "targetIcon": "asteroid"
        },
        {
          "prompt": "Qual é a posição do astronauta?",
          "choices": [
            "C1",
            "B3",
            "E2",
            "D4"
          ],
          "correctIndex": 1,
          "objects": [
            {
              "icon": "astronaut",
              "at": "B3"
            }
          ],
          "targetIcon": "astronaut"
        },
        {
          "prompt": "Onde está a lua?",
          "choices": [
            "A5",
            "C4",
            "D2",
            "E1"
          ],
          "correctIndex": 3,
          "objects": [
            {
              "icon": "moon",
              "at": "E1"
            }
          ],
          "targetIcon": "moon"
        }
      ],
      "3": [
        {
          "prompt": "Qual operação tem como resultado 100?",
          "choices": [
            "50 + 50",
            "55 + 55",
            "60 + 60",
            "70 + 40"
          ],
          "correctIndex": 0,
          "target": 100
        },
        {
          "prompt": "Qual operação tem como resultado 100?",
          "choices": [
            "40 + 50",
            "60 + 35",
            "70 + 30",
            "50 + 45"
          ],
          "correctIndex": 2,
          "target": 100
        },
        {
          "prompt": "Qual operação tem como resultado 100?",
          "choices": [
            "80 + 10",
            "70 + 70",
            "30 + 80",
            "90 + 10"
          ],
          "correctIndex": 3,
          "target": 100
        },
        {
          "prompt": "Qual operação tem como resultado 100?",
          "choices": [
            "90 + 1",
            "50 + 50",
            "70 + 50",
            "80 + 30"
          ],
          "correctIndex": 1,
          "target": 100
        },
        {
          "prompt": "Qual operação tem como resultado 100?",
          "choices": [
            "20 + 20",
            "30 + 30",
            "60 + 40",
            "50 + 40"
          ],
          "correctIndex": 2,
          "target": 100
        }
      ]
    },
    "clues": [
      {
        "prompt": "Qual é o número par: 2 ou 3?",
        "choices": [
          "2",
          "3"
        ],
        "correctIndex": 0
      },
      {
        "prompt": "Qual é o número ímpar: 5 ou 6?",
        "choices": [
          "5",
          "6"
        ],
        "correctIndex": 0
      },
      {
        "prompt": "Qual é o número que vem depois do 8?",
        "choices": [
          "7",
          "8",
          "9",
          "10"
        ],
        "correctIndex": 2
      },
      {
        "prompt": "Qual é o número que vem antes do 7?",
        "choices": [
          "5",
          "6",
          "7",
          "8"
        ],
        "correctIndex": 1
      }
    ]
  },
  "medio": {
    "name": "Médio",
    "levels": {
      "1": [
        {
          "prompt": "Qual operação tem como resultado 9?",
          "choices": [
            "4 + 5",
            "6 + 2",
            "5 + 3",
            "8 + 0"
          ],
          "correctIndex": 0,
          "target": 9
        },
        {
          "prompt": "Qual operação tem como resultado 10?",
          "choices": [
            "4 + 5",
            "6 + 2",
            "5 + 3",
            "8 + 2"
          ],
          "correctIndex": 3,
          "target": 10
        },
        {
          "prompt": "Qual operação tem como resultado 8?",
          "choices": [
            "4 + 5",
            "6 + 3",
            "5 + 3",
            "8 + 1"
          ],
          "correctIndex": 2,
          "target": 8
        },
        {
          "prompt": "Qual operação tem como resultado 14?",
          "choices": [
            "6 + 5",
            "6 + 3",
            "7 + 7",
            "8 + 0"
          ],
          "correctIndex": 2,
          "target": 14
        },
        {
          "prompt": "Qual operação tem como resultado 15?",
          "choices": [
            "9 + 5",
            "7 + 7",
            "6 + 8",
            "8 + 7"
          ],
          "correctIndex": 3,
          "target": 15
        }
      ],
      "2": [
        {
          "prompt": "Se o astronauta andar 3 casas para cima e 2 casas para a esquerda, ele vai ficar na mesma posição do(a):",
          "choices": [
            "SOL",
            "LUA",
            "ASTEROIDE",
            "ESTRELA"
          ],
          "correctIndex": 3,
          "objects": [
            {
              "icon": "sun",
              "at": "A2"
            },
            {
              "icon": "star",
              "at": "B2"
            },
            {
              "icon": "moon",
              "at": "B5"
            },
            {
              "icon": "asteroid",
              "at": "C1"
            },
            {
              "icon": "astronaut",
              "at": "E4"
            }
          ],
          "targetIcon": "astronaut",
          "moves": [
            -3,
            -2
          ]
        },
        {
          "prompt": "Qual é a localização da estrela-alfa?",
          "choices": [
            "A1",
            "D5",
            "B2",
            "C3"
          ],
          "correctIndex": 0,
          "objects": [
            {
              "icon": "alpha",
              "at": "A1"
            }
          ],
          "targetIcon": "alpha"
        },
        {
          "prompt": "Onde está o asteroide?",
          "choices": [
            "A4",
            "D5",
            "B4",
            "C2"
          ],
          "correctIndex": 2,
          "objects": [
            {
              "icon": "asteroid",
              "at": "B4"
            }
          ],
          "targetIcon": "asteroid"
        },
        {
          "prompt": "Em qual posição está o astronauta?",
          "choices": [
            "C1",
            "E3",
            "C2",
            "E4"
          ],
          "correctIndex": 1,
          "objects": [
            {
              "icon": "astronaut",
              "at": "E3"
            }
          ],
          "targetIcon": "astronaut"
        },
        {
          "prompt": "Qual é a posição da lua?",
          "choices": [
            "A5",
            "C4",
            "D2",
            "E1"
          ],
          "correctIndex": 2,
          "objects": [
            {
              "icon": "moon",
              "at": "D2"
            }
          ],
          "targetIcon": "moon"
        }
      ],
      "3": [
        {
          "prompt": "Qual operação tem como resultado 100?",
          "choices": [
            "55 + 45",
            "55 + 55",
            "45 + 45",
            "60 + 45"
          ],
          "correctIndex": 0,
          "target": 100
        },
        {
          "prompt": "Qual operação tem como resultado 100?",
          "choices": [
            "45 + 50",
            "60 + 35",
            "25 + 75",
            "50 + 45"
          ],
          "correctIndex": 2,
          "target": 100
        },
        {
          "prompt": "Qual operação tem como resultado 100?",
          "choices": [
            "78 + 21",
            "77 + 34",
            "33 + 77",
            "65 + 35"
          ],
          "correctIndex": 3,
          "target": 100
        },
        {
          "prompt": "Qual operação tem como resultado 100?",
          "choices": [
            "98 + 1",
            "95 + 6",
            "84 + 26",
            "94 + 6"
          ],
          "correctIndex": 3,
          "target": 100
        },
        {
          "prompt": "Qual operação tem como resultado 100?",
          "choices": [
            "45 + 45",
            "55 + 45",
            "60 + 30",
            "65 + 25"
          ],
          "correctIndex": 1,
          "target": 100
        }
      ]
    },
    "clues": [
      {
        "prompt": "Quantos números pares há entre 1 e 17?",
        "choices": [
          "7",
          "8",
          "9",
          "10"
        ],
        "correctIndex": 1
      },
      {
        "prompt": "Quantos números ímpares há entre 0 e 10?",
        "choices": [
          "4",
          "5",
          "6",
          "7"
        ],
        "correctIndex": 1
      },
      {
        "prompt": "Quantas vezes o algarismo 1 aparece ao escrever os números de 0 a 13? Conte também as duas vezes em 11.",
        "choices": [
          "5",
          "6",
          "7",
          "8"
        ],
        "correctIndex": 1
      },
      {
        "prompt": "Na ordem do alfabeto, A vale 1, B vale 2 e C vale 3. Quanto vale a letra I?",
        "choices": [
          "7",
          "8",
          "9",
          "10"
        ],
        "correctIndex": 2
      }
    ]
  },
  "dificil": {
    "name": "Difícil",
    "levels": {
      "1": [
        {
          "prompt": "Qual operação tem como resultado 16?",
          "choices": [
            "9 + 7",
            "6 + 6",
            "5 + 8",
            "9 + 3"
          ],
          "correctIndex": 0,
          "target": 16
        },
        {
          "prompt": "Qual operação tem como resultado 13?",
          "choices": [
            "9 + 5",
            "6 + 8",
            "5 + 7",
            "6 + 7"
          ],
          "correctIndex": 3,
          "target": 13
        },
        {
          "prompt": "Qual operação tem como resultado 18?",
          "choices": [
            "9 + 5",
            "6 + 8",
            "9 + 9",
            "8 + 9"
          ],
          "correctIndex": 2,
          "target": 18
        },
        {
          "prompt": "Qual operação tem como resultado 17?",
          "choices": [
            "7 + 9",
            "4 + 9",
            "8 + 9",
            "5 + 9"
          ],
          "correctIndex": 2,
          "target": 17
        },
        {
          "prompt": "Qual operação tem como resultado 14?",
          "choices": [
            "7 + 8",
            "6 + 9",
            "5 + 8",
            "8 + 6"
          ],
          "correctIndex": 3,
          "target": 14
        }
      ],
      "2": [
        {
          "prompt": "Se o astronauta andar 3 casas para cima, duas casas para a esquerda e uma casa para baixo, em qual posição ele vai ficar?",
          "choices": [
            "C2",
            "E3",
            "B2",
            "E4"
          ],
          "correctIndex": 0,
          "objects": [
            {
              "icon": "astronaut",
              "at": "E4"
            }
          ],
          "targetIcon": "astronaut",
          "moves": [
            -2,
            -2
          ]
        },
        {
          "prompt": "Qual é a localização da estrela-alfa?",
          "choices": [
            "A1",
            "D5",
            "B2",
            "C3"
          ],
          "correctIndex": 1,
          "objects": [
            {
              "icon": "alpha",
              "at": "D5"
            }
          ],
          "targetIcon": "alpha"
        },
        {
          "prompt": "Onde está o asteroide?",
          "choices": [
            "A4",
            "D5",
            "B4",
            "C2"
          ],
          "correctIndex": 3,
          "objects": [
            {
              "icon": "asteroid",
              "at": "C2"
            }
          ],
          "targetIcon": "asteroid"
        },
        {
          "prompt": "Qual é a posição da lua?",
          "choices": [
            "A5",
            "C4",
            "D2",
            "E1"
          ],
          "correctIndex": 0,
          "objects": [
            {
              "icon": "moon",
              "at": "A5"
            }
          ],
          "targetIcon": "moon"
        },
        {
          "prompt": "Onde está o sol?",
          "choices": [
            "D1",
            "E3",
            "C2",
            "E4"
          ],
          "correctIndex": 2,
          "objects": [
            {
              "icon": "sun",
              "at": "C2"
            }
          ],
          "targetIcon": "sun"
        }
      ],
      "3": [
        {
          "prompt": "Qual operação tem como resultado 100?",
          "choices": [
            "78 + 22",
            "55 + 55",
            "45 + 45",
            "60 + 45"
          ],
          "correctIndex": 0,
          "target": 100
        },
        {
          "prompt": "Qual operação tem como resultado 100?",
          "choices": [
            "45 + 50",
            "60 + 35",
            "56 + 44",
            "50 + 45"
          ],
          "correctIndex": 2,
          "target": 100
        },
        {
          "prompt": "Qual operação tem como resultado 100?",
          "choices": [
            "78 + 21",
            "77 + 34",
            "33 + 77",
            "59 + 41"
          ],
          "correctIndex": 3,
          "target": 100
        },
        {
          "prompt": "Qual operação tem como resultado 100?",
          "choices": [
            "98 + 1",
            "32 + 38",
            "85 + 26",
            "94 + 6"
          ],
          "correctIndex": 3,
          "target": 100
        },
        {
          "prompt": "Qual operação tem como resultado 100?",
          "choices": [
            "45 + 45",
            "55 + 45",
            "60 + 30",
            "65 + 25"
          ],
          "correctIndex": 1,
          "target": 100
        }
      ]
    },
    "clues": [
      {
        "prompt": "Pensei em um número, somei 5 e obtive 13. Qual é esse número?",
        "choices": [
          "6",
          "7",
          "8",
          "9"
        ],
        "correctIndex": 2
      },
      {
        "prompt": "Pensei em um número, diminui 3 e obtive 4. Qual é esse número?",
        "choices": [
          "5",
          "6",
          "7",
          "8"
        ],
        "correctIndex": 2
      },
      {
        "prompt": "Pensei em um número, multipliquei por 2 e obtive 14. Qual é esse número?",
        "choices": [
          "5",
          "6",
          "7",
          "8"
        ],
        "correctIndex": 2
      },
      {
        "prompt": "Pensei em um número, dividi por 2 e obtive 3. Qual é esse número?",
        "choices": [
          "4",
          "5",
          "6",
          "7"
        ],
        "correctIndex": 2
      }
    ]
  }
};

export const LEVEL_NAMES = ['Central de energia', 'Mapa estelar', 'Tanque de combustível'];
