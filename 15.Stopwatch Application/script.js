let timer = null;
let startTime = 0;
let elapsedTime = 0;
let running = false;

const display = document.getElementById("display");
const startBtn = document.getElementById("startBtn");
const stopBtn = document.getElementById("stopBtn");
const resetBtn = document.getElementById("resetBtn");

function formatTime(ms) {
  let totalSeconds = Math.floor(ms / 1000);
  let minutes = Math.floor(totalSeconds / 60);
  let seconds = totalSeconds % 60;
  let milliseconds = Math.floor((ms % 1000) / 10);

  return (
    String(minutes).padStart(2, '0') + ":" +
    String(seconds).padStart(2, '0') + ":" +
    String(milliseconds).padStart(2, '0')
  );
}

function updateDisplay() {
  display.textContent = formatTime(elapsedTime);
}

startBtn.addEventListener("click", () => {
  if (!running) {
    running = true;
    startTime = Date.now() - elapsedTime;

    timer = setInterval(() => {
      elapsedTime = Date.now() - startTime;
      updateDisplay();
    }, 10);
  }
});

stopBtn.addEventListener("click", () => {
  if (running) {
    running = false;
    clearInterval(timer);
  }
});

resetBtn.addEventListener("click", () => {
  clearInterval(timer);
  running = false;
  elapsedTime = 0;
  updateDisplay();
});