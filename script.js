function add(a, b) {
  return a + b;
}

function subtract(a, b) {
  return a - b;
}

function multiply(a, b) {
  return a * b;
}

function divide(a, b) {
  return a / b;
}

function operate(operator, a, b) {
  if (operator === '+') return add(a, b);
  if (operator === '-') return subtract(a, b);
  if (operator === '*') return multiply(a, b);
  if (operator === '/') return divide(a, b);
}
let firstNum = null;
let operator = null;
let displayValue = '0';
let waitingForSecond = false;

const display = document.querySelector('.display');

function updateDisplay() {
  display.textContent = displayValue;
}

function pressDigit(digit) {
  if (displayValue === '0') {
    displayValue = digit;
  } else {
    displayValue += digit;
  }
  updateDisplay();
}

function pressOperator(op) {
  const current = parseFloat(displayValue);

  // If we already have a first number and operator, and the user
  // hasn't started typing the second number yet, just swap the operator
  if (firstNum !== null && operator !== null && waitingForSecond) {
    operator = op;
    return;
  }

  // If we have everything, evaluate before storing new operator
  if (firstNum !== null && operator !== null) {
    const result = operate(operator, firstNum, current);
    displayValue = String(result);
    firstNum = parseFloat(displayValue);
    updateDisplay();
  } else {
    firstNum = current;
  }

  operator = op;
  waitingForSecond = true;
}

function pressEquals() {
  if (firstNum === null || operator === null) return;

  const secondNum = parseFloat(displayValue);
  const result = operate(operator, firstNum, secondNum);

  displayValue = String(result);
  firstNum = null;
  operator = null;
  waitingForSecond = false;
  updateDisplay();
}
document.querySelectorAll('.btn-digit').forEach((btn) => {
  btn.addEventListener('click', () => {
    pressDigit(btn.dataset.digit);
  });
});
document.querySelectorAll('.btn-operator').forEach((btn) => {
  btn.addEventListener('click', () => pressOperator(btn.dataset.op));
});
document.querySelector('.btn-equals').addEventListener('click', pressEquals);
function pressClear() {
  firstNum = null;
  operator = null;
  displayValue = '0';
  waitingForSecond = false;
  updateDisplay();
}

document.querySelector('.btn-clear').addEventListener('click', pressClear);