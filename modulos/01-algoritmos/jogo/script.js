const PHASES = [
  {
    title: "Fazer um café",
    steps: ["Colocar o filtro no coador", "Colocar o pó no filtro", "Despejar a água quente no pó", "Servir o café"],
  },
  {
    title: "Lavar as mãos",
    steps: ["Molhar as mãos", "Passar o sabonete", "Esfregar as mãos", "Enxaguar o sabonete", "Secar as mãos"],
  },
  {
    title: "Escovar os dentes",
    steps: ["Pegar a escova", "Colocar a pasta na escova", "Escovar os dentes", "Lavar a escova", "Guardar a escova"],
  },
  {
    title: "Atravessar a rua",
    steps: ["Parar na calçada", "Esperar o sinal de pedestre abrir", "Olhar para os dois lados", "Atravessar pela faixa", "Chegar à outra calçada"],
  },
  {
    title: "Enviar uma mensagem",
    steps: ["Desbloquear o celular", "Abrir o aplicativo de mensagens", "Escolher o contato", "Escrever a mensagem", "Tocar em enviar"],
  },
];

const MOVE_UP = -1;
const MOVE_DOWN = 1;

const elements = {
  title: document.getElementById("phase-title"),
  counter: document.getElementById("phase-counter"),
  list: document.getElementById("step-list"),
  feedback: document.getElementById("feedback"),
  action: document.getElementById("action"),
  score: document.getElementById("score"),
  resultTitle: document.getElementById("result-title"),
  reviewTitle: document.getElementById("review-title"),
  reviewList: document.getElementById("review-list"),
  restart: document.getElementById("restart"),
  showReview: document.getElementById("show-review"),
  closeReview: document.getElementById("close-review"),
};

const screens = {
  play: document.getElementById("play-screen"),
  result: document.getElementById("result-screen"),
  review: document.getElementById("review-screen"),
};

const state = {
  phaseIndex: 0,
  order: [],
  isChecked: false,
  isSolved: false,
  checkCount: 0,
  firstTryHits: 0,
};

const isInOrder = (order) => order.every((step, position) => step === position);

const isLastPhase = () => state.phaseIndex === PHASES.length - 1;

function shuffledOrder(size) {
  const order = [...Array(size).keys()];
  do {
    for (let i = order.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [order[i], order[j]] = [order[j], order[i]];
    }
  } while (isInOrder(order));
  return order;
}

function createElement(tag, className, text = "") {
  const element = document.createElement(tag);
  element.className = className;
  element.textContent = text;
  return element;
}

function createMoveButton(position, direction, stepText) {
  const isUp = direction === MOVE_UP;
  const button = createElement("button", "move", isUp ? "↑" : "↓");
  const target = position + direction;
  button.type = "button";
  button.disabled = state.isSolved || target < 0 || target >= state.order.length;
  button.setAttribute("aria-label", `${isUp ? "Subir" : "Descer"}: ${stepText}`);
  button.addEventListener("click", () => moveStep(position, direction));
  return button;
}

function createStep(step, position) {
  const text = PHASES[state.phaseIndex].steps[step];
  const item = createElement("li", "step");
  item.append(createElement("span", "step-number", position + 1), createElement("span", "step-text", text));

  if (state.isChecked) {
    const isRight = step === position;
    item.classList.add(isRight ? "is-right" : "is-wrong");
    item.append(createElement("span", "step-result", isRight ? "certo" : "errado"));
  }

  item.append(createMoveButton(position, MOVE_UP, text), createMoveButton(position, MOVE_DOWN, text));
  return item;
}

function actionLabel() {
  if (!state.isSolved) return "Conferir";
  return isLastPhase() ? "Ver resultado" : "Próxima fase";
}

function render() {
  elements.title.textContent = PHASES[state.phaseIndex].title;
  elements.counter.textContent = `Fase ${state.phaseIndex + 1} de ${PHASES.length}`;
  elements.list.replaceChildren(...state.order.map(createStep));
  elements.action.textContent = actionLabel();
}

function keepFocus(position, direction) {
  const buttons = elements.list.children[position].querySelectorAll(".move");
  const preferred = buttons[direction === MOVE_UP ? 0 : 1];
  const fallback = buttons[direction === MOVE_UP ? 1 : 0];
  (preferred.disabled ? fallback : preferred).focus();
}

function moveStep(position, direction) {
  const target = position + direction;
  [state.order[position], state.order[target]] = [state.order[target], state.order[position]];
  state.isChecked = false;
  elements.feedback.textContent = "";
  render();
  keepFocus(target, direction);
}

function resultMessage() {
  if (!state.isSolved) return "Ainda não. Ajuste os passos marcados como errados.";
  return "Muito bem, a ordem está certa.";
}

function checkAnswer() {
  state.isChecked = true;
  state.isSolved = isInOrder(state.order);
  state.checkCount++;
  if (state.isSolved && state.checkCount === 1) state.firstTryHits++;
  elements.feedback.textContent = resultMessage();
  render();
}

function loadPhase(phaseIndex) {
  state.phaseIndex = phaseIndex;
  state.order = shuffledOrder(PHASES[phaseIndex].steps.length);
  state.isChecked = false;
  state.isSolved = false;
  state.checkCount = 0;
  elements.feedback.textContent = "";
  render();
}

function showScreen(name) {
  Object.entries(screens).forEach(([key, screen]) => {
    screen.hidden = key !== name;
  });
}

function showResult() {
  elements.score.textContent = `Você acertou ${state.firstTryHits} de ${PHASES.length} fases.`;
  showScreen("result");
  elements.resultTitle.focus();
}

function createReviewCard({ title, steps }) {
  const card = createElement("article", "review-card");
  const list = createElement("ol", "");
  list.append(...steps.map((step) => createElement("li", "", step)));
  card.append(createElement("h3", "", title), list);
  return card;
}

function showReview() {
  elements.reviewList.replaceChildren(...PHASES.map(createReviewCard));
  showScreen("review");
  elements.reviewTitle.focus();
}

function startGame() {
  state.firstTryHits = 0;
  loadPhase(0);
  showScreen("play");
}

elements.action.addEventListener("click", () => {
  if (!state.isSolved) {
    checkAnswer();
  } else if (isLastPhase()) {
    showResult();
  } else {
    loadPhase(state.phaseIndex + 1);
  }
});

elements.restart.addEventListener("click", startGame);
elements.showReview.addEventListener("click", showReview);
elements.closeReview.addEventListener("click", showResult);

startGame();
