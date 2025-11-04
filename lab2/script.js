// ==== DOM SELECTION ====
const display = document.getElementById('display');
const buttons = document.querySelectorAll('.btn');
const equals = document.getElementById('equals');
const clear = document.getElementById('clear');

// ==== EVENT LISTENERS ====

// Add number/operator clicks
buttons.forEach(button => {
  button.addEventListener('click', () => {
    display.value += button.textContent;
  });
});

// Handle equal (=)
equals.addEventListener('click', () => {
  calculateResult();
});

// Handle clear (C)
clear.addEventListener('click', () => {
  display.value = '';
});

// ==== LOGIC FUNCTIONS ====
function calculateResult() {
  try {
    let expression = display.value
      .replace(/×/g, '*')
      .replace(/÷/g, '/');

    display.value = eval(expression);
  } catch {
    display.value = 'Error';
  }
}
