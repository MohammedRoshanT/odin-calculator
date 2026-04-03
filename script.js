// ─── Math functions ───────────────────────────────────────────
function add(a, b) { return a + b; }
function subtract(a, b) { return a - b; }
function multiply(a, b) { return a * b; }
function divide(a, b) {
  if (b === 0) return 'Math Error!';
  return a / b;
}

function operate(operator, a, b) {
  if (operator === '+') return add(a, b);
  if (operator === '-') return subtract(a, b);
  if (operator === '*') return multiply(a, b);
  if (operator === '/') return divide(a, b);
}

function roundResult(num) {
  return parseFloat(num.toPrecision(10));
}

// ─── State ────────────────────────────────────────────────────
let firstNum = null;
let operator = null;
let displayValue = '0';
let waitingForSecond = false;
let justCalculated = false;

// ─── Display ──────────────────────────────────────────────────
const display = document.querySelector('.display');

function updateDisplay() {
  display.textContent = displayValue;
}

// ─── Button handlers ──────────────────────────────────────────
function pressDigit(digit) {
  if (justCalculated) {
    displayValue = digit;
    justCalculated = false;
  } else if (waitingForSecond) {
    displayValue = digit;
    waitingForSecond = false;
  } else if (displayValue === '0') {
    displayValue = digit;
  } else {
    displayValue += digit;
  }
  updateDisplay();
}

function pressDot() {
  if (justCalculated) {
    displayValue = '0.';
    justCalculated = false;
    updateDisplay();
    return;
  }
  if (waitingForSecond) {
    displayValue = '0.';
    waitingForSecond = false;
    updateDisplay();
    return;
  }
  if (displayValue.includes('.')) return;
  displayValue += '.';
  updateDisplay();
}

function pressOperator(op) {
  const current = parseFloat(displayValue);

  // consecutive operator press — just swap the operator
  if (firstNum !== null && operator !== null && waitingForSecond) {
    operator = op;
    return;
  }

  // already have a pending operation — evaluate it first
  if (firstNum !== null && operator !== null) {
    const result = operate(operator, firstNum, current);
    if (typeof result === 'string') {
      displayValue = result;
      firstNum = null;
      operator = null;
      waitingForSecond = false;
      justCalculated = false;
      updateDisplay();
      return;
    }
    const rounded = roundResult(result);
    displayValue = String(rounded);
    firstNum = rounded;
    updateDisplay();
  } else {
    firstNum = current;
  }

  operator = op;
  waitingForSecond = true;
  justCalculated = false;
}

function pressEquals() {
  if (firstNum === null || operator === null) return;

  const secondNum = parseFloat(displayValue);
  const result = operate(operator, firstNum, secondNum);

  if (typeof result === 'string') {
    displayValue = result;
  } else {
    displayValue = String(roundResult(result));
  }

  firstNum = null;
  operator = null;
  waitingForSecond = false;
  justCalculated = true;
  updateDisplay();
}

function pressClear() {
  firstNum = null;
  operator = null;
  displayValue = '0';
  waitingForSecond = false;
  justCalculated = false;
  updateDisplay();
}

function pressBackspace() {
  if (waitingForSecond || justCalculated) return;
  displayValue = displayValue.length === 1 ? '0' : displayValue.slice(0, -1);
  updateDisplay();
}

// ─── Event listeners ──────────────────────────────────────────
document.querySelectorAll('.btn-digit').forEach((btn) => {
  btn.addEventListener('click', () => pressDigit(btn.dataset.digit));
});

document.querySelectorAll('.btn-operator').forEach((btn) => {
  btn.addEventListener('click', () => pressOperator(btn.dataset.op));
});

document.querySelector('.btn-equals').addEventListener('click', pressEquals);
document.querySelector('.btn-clear').addEventListener('click', pressClear);
document.querySelector('.btn-dot').addEventListener('click', pressDot);
document.querySelector('.btn-backspace').addEventListener('click', pressBackspace);

// ─── Keyboard support ─────────────────────────────────────────
document.addEventListener('keydown', (e) => {
  if (e.key >= '0' && e.key <= '9') pressDigit(e.key);
  else if (e.key === '.') pressDot();
  else if (e.key === '+') pressOperator('+');
  else if (e.key === '-') pressOperator('-');
  else if (e.key === '*') pressOperator('*');
  else if (e.key === '/') { e.preventDefault(); pressOperator('/'); }
  else if (e.key === 'Enter' || e.key === '=') pressEquals();
  else if (e.key === 'Backspace') pressBackspace();
  else if (e.key === 'Escape') pressClear();
});