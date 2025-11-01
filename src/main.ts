// CMPM 121 Smelly Code Activity (Refactored Clean Version)

// Counter state variable
let counterValue = 0;

// UI constants
const INCREMENT_BUTTON_ID = "increment";
const DECREMENT_BUTTON_ID = "dec";
const RESET_BUTTON_ID = "reset";
const COUNTER_SPAN_ID = "counter";
const HEADING_TEXT = "CMPM 121 Project";

// Create UI elements
function createUI(): void {
  document.body.innerHTML = `
    <h1>${HEADING_TEXT}</h1>
    <p>Counter: <span id="${COUNTER_SPAN_ID}">0</span></p>
    <button id="${INCREMENT_BUTTON_ID}">Increment</button>
    <button id="${DECREMENT_BUTTON_ID}">Decrement</button>
    <button id="${RESET_BUTTON_ID}">Reset</button>
  `;
}

// Update display helper
function updateDisplay(counterEl: HTMLElement): void {
  counterEl.innerHTML = `${counterValue}`;
  document.title = `Clicked ${counterValue}`;
  document.body.style.backgroundColor = counterValue % 2 ? "pink" : "lightblue";
}

// Bind event handlers to buttons
function bindEventHandlers(): void {
  const incrementBtn = document.getElementById(INCREMENT_BUTTON_ID);
  const decrementBtn = document.getElementById(DECREMENT_BUTTON_ID);
  const resetBtn = document.getElementById(RESET_BUTTON_ID);
  const counterEl = document.getElementById(COUNTER_SPAN_ID);

  // TypeScript null safety check
  if (!incrementBtn || !decrementBtn || !resetBtn || !counterEl) return;

  // All elements exist, so we can safely use them
  const counter = counterEl;

  incrementBtn.addEventListener("click", () => {
    counterValue++;
    updateDisplay(counter);
  });

  decrementBtn.addEventListener("click", () => {
    counterValue--;
    updateDisplay(counter);
  });

  resetBtn.addEventListener("click", () => {
    counterValue = 0;
    updateDisplay(counter);
  });
}

// Setup the app
function setup(): void {
  createUI();
  bindEventHandlers();
}

// Start the counter app
function start(): void {
  setup();
}

start();
