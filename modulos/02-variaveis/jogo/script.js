const NUMBER_PATTERN = /^-?\d+([.,]\d+)?$/;
const TOTAL_CHALLENGES = PHASES.reduce((sum, phase) => sum + phase.challenges.length, 0);

const elements = {
  title: document.getElementById("phase-title"),
  counter: document.getElementById("counter"),
  progress: document.getElementById("progress"),
  question: document.getElementById("question"),
  board: document.getElementById("board"),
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
  challengeIndex: 0,
  checkCount: 0,
  firstTryHits: 0,
  isSolved: false,
};

const currentPhase = () => PHASES[state.phaseIndex];
const currentChallenge = () => currentPhase().challenges[state.challengeIndex];
const isLastChallenge = () => state.challengeIndex === currentPhase().challenges.length - 1;
const isLastPhase = () => state.phaseIndex === PHASES.length - 1;
const parseNumber = (text) => (NUMBER_PATTERN.test(text) ? Number(text.replace(",", ".")) : null);

function createElement(tag, className = "", text = "") {
  const element = document.createElement(tag);
  element.className = className;
  element.textContent = text;
  return element;
}

function createCode(code) {
  const element = createElement("code");
  if (code.startsWith("let ")) {
    element.append(createElement("em", "", "let"), code.slice(3));
  } else {
    element.textContent = code;
  }
  return element;
}

function createAnswerInput(variable, lineNumber) {
  const input = createElement("input", "answer");
  input.type = "text";
  input.inputMode = "decimal";
  input.autocomplete = "off";
  input.placeholder = "?";
  input.maxLength = 8;
  input.setAttribute("aria-label", `Valor de ${variable} depois da linha ${lineNumber}`);
  input.addEventListener("input", () => clearMark(input.closest(".line")));
  return input;
}

function createTraceLine({ code, value, isGiven }, index) {
  const { variable } = currentChallenge();
  const line = createElement("div", "line");
  const card = createElement("div", "card");
  const field = isGiven ? createElement("span", "given", value) : createAnswerInput(variable, index + 1);
  card.append(createCode(code), createElement("span", "mark"), field);
  line.append(createElement("b", "", index + 1), card);
  return line;
}

function createOption(option) {
  const label = createElement("label", "option");
  const input = createElement("input");
  input.type = "radio";
  input.name = "option";
  input.value = option;
  input.addEventListener("change", clearChoiceMarks);
  label.append(input, createElement("span", "", option));
  return label;
}

function renderTrace({ variable, lines }) {
  elements.question.textContent = `Quanto vale ${variable} depois de cada linha?`;
  elements.board.replaceChildren(...lines.map(createTraceLine));
}

function renderChoice({ code, options }) {
  const snippet = createElement("div", "snippet");
  const list = createElement("div", "options");
  snippet.append(createCode(code));
  list.append(...options.map(createOption));
  elements.question.textContent = currentPhase().question;
  elements.board.replaceChildren(snippet, list);
}

function renderProgress() {
  const marks = currentPhase().challenges.map((_, index) =>
    createElement("s", index <= state.challengeIndex ? "on" : ""),
  );
  elements.progress.replaceChildren(...marks);
}

function renderChallenge() {
  const { title, type, challenges } = currentPhase();
  elements.title.textContent = title;
  elements.counter.textContent =
    `Fase ${state.phaseIndex + 1} de ${PHASES.length} · Desafio ${state.challengeIndex + 1} de ${challenges.length}`;
  renderProgress();
  const render = type === TRACE ? renderTrace : renderChoice;
  render(currentChallenge());
  elements.feedback.textContent = "";
  elements.action.textContent = "Conferir";
}

function clearMark(element) {
  element.classList.remove("is-right", "is-wrong");
  const mark = element.querySelector(".mark");
  if (mark) mark.textContent = "";
  elements.feedback.textContent = "";
}

function clearChoiceMarks() {
  elements.board.querySelectorAll(".option").forEach(clearMark);
}

function markElement(element, isRight) {
  element.classList.add(isRight ? "is-right" : "is-wrong");
}

function checkTrace({ lines }) {
  const inputs = [...elements.board.querySelectorAll(".answer")];
  const values = inputs.map((input) => input.value.trim());

  if (values.some((value) => value === "")) return { problem: "Preencha todos os campos." };
  if (values.some((value) => parseNumber(value) === null)) {
    return { problem: "Use apenas números, como 7 ou 7,5." };
  }

  const expected = lines.filter((line) => !line.isGiven).map((line) => line.value);
  const results = values.map((value, index) => parseNumber(value) === expected[index]);

  results.forEach((isRight, index) => {
    const line = inputs[index].closest(".line");
    clearMark(line);
    markElement(line, isRight);
    line.querySelector(".mark").textContent = isRight ? "certo" : "errado";
  });
  return { isCorrect: results.every(Boolean) };
}

function checkChoice({ answer }) {
  const selected = elements.board.querySelector("input:checked");
  if (!selected) return { problem: "Escolha uma opção." };

  const isCorrect = selected.value === answer;
  clearChoiceMarks();
  markElement(selected.closest(".option"), isCorrect);
  return { isCorrect };
}

function nextLabel() {
  if (!isLastChallenge()) return "Próximo desafio";
  return isLastPhase() ? "Ver resultado" : "Próxima fase";
}

function lockBoard() {
  elements.board.querySelectorAll("input").forEach((input) => {
    input.disabled = true;
  });
}

function checkAnswer() {
  const check = currentPhase().type === TRACE ? checkTrace : checkChoice;
  const { problem, isCorrect } = check(currentChallenge());

  if (problem) {
    elements.feedback.textContent = problem;
    return;
  }

  state.checkCount++;
  state.isSolved = isCorrect;

  if (!isCorrect) {
    elements.feedback.textContent = "Ainda não. Tente de novo.";
    return;
  }

  if (state.checkCount === 1) state.firstTryHits++;
  lockBoard();
  elements.feedback.textContent = "Muito bem, está certo.";
  elements.action.textContent = nextLabel();
  elements.action.focus();
}

function loadChallenge(phaseIndex, challengeIndex) {
  Object.assign(state, { phaseIndex, challengeIndex, checkCount: 0, isSolved: false });
  renderChallenge();
}

function showScreen(name) {
  Object.entries(screens).forEach(([key, screen]) => {
    screen.hidden = key !== name;
  });
}

function showResult() {
  elements.score.textContent = `Você acertou ${state.firstTryHits} de ${TOTAL_CHALLENGES} desafios.`;
  showScreen("result");
  elements.resultTitle.focus();
}

function goForward() {
  if (!isLastChallenge()) {
    loadChallenge(state.phaseIndex, state.challengeIndex + 1);
  } else if (!isLastPhase()) {
    loadChallenge(state.phaseIndex + 1, 0);
  } else {
    showResult();
  }
}

function describeAnswer(type, challenge) {
  if (type === CHOICE) return [`${challenge.code}  →  ${challenge.answer}`];
  return challenge.lines.map(({ code, value }) => `${code}  →  ${value}`);
}

function createReviewCard({ title, type, challenges }) {
  const card = createElement("article", "review-card");
  const blocks = challenges.map((challenge) =>
    createElement("pre", "", describeAnswer(type, challenge).join("\n")),
  );
  card.append(createElement("h3", "", title), ...blocks);
  return card;
}

function showReview() {
  elements.reviewList.replaceChildren(...PHASES.map(createReviewCard));
  showScreen("review");
  elements.reviewTitle.focus();
}

function startGame() {
  state.firstTryHits = 0;
  loadChallenge(0, 0);
  showScreen("play");
}

screens.play.addEventListener("submit", (event) => {
  event.preventDefault();
  if (state.isSolved) {
    goForward();
  } else {
    checkAnswer();
  }
});

elements.restart.addEventListener("click", startGame);
elements.showReview.addEventListener("click", showReview);
elements.closeReview.addEventListener("click", showResult);

startGame();
