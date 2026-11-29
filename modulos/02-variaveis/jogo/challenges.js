const TRACE = "trace";
const CHOICE = "choice";
const TYPE_OPTIONS = ["Texto", "Número", "Booleano"];

const PHASES = [
  {
    title: "Teste de mesa",
    type: TRACE,
    challenges: [
      {
        variable: "total",
        lines: [
          { code: "let total = 4;", value: 4, isGiven: true },
          { code: "total = total + 6;", value: 10 },
          { code: "total = total / 2;", value: 5 },
        ],
      },
      {
        variable: "pontos",
        lines: [
          { code: "let pontos = 10;", value: 10, isGiven: true },
          { code: "pontos = pontos - 3;", value: 7 },
          { code: "pontos = pontos * 4;", value: 28 },
        ],
      },
      {
        variable: "saldo",
        lines: [
          { code: "let saldo = 15;", value: 15, isGiven: true },
          { code: "saldo = saldo / 2;", value: 7.5 },
          { code: "saldo = saldo + 1;", value: 8.5 },
        ],
      },
    ],
  },
  {
    title: "Qual é o tipo?",
    type: CHOICE,
    question: "Qual é o tipo deste valor?",
    challenges: [
      { code: '"25"', options: TYPE_OPTIONS, answer: "Texto" },
      { code: "false", options: TYPE_OPTIONS, answer: "Booleano" },
      { code: "3.14", options: TYPE_OPTIONS, answer: "Número" },
    ],
  },
  {
    title: "Qual é a saída?",
    type: CHOICE,
    question: "O que aparece no console?",
    challenges: [
      { code: 'console.log("2" + 3);', options: ["5", "23", "Erro"], answer: "23" },
      { code: "console.log(7 % 2);", options: ["3.5", "1", "3"], answer: "1" },
      { code: 'console.log(10 === "10");', options: ["true", "false", "Erro"], answer: "false" },
    ],
  },
];
