const startButton = document.getElementById("start-btn");
const target = document.getElementById("target");
const gameBoard = document.getElementById("game-board");
const timeDisplay = document.getElementById("time");
const scoreDisplay = document.getElementById("score");
const bestScoreDisplay = document.getElementById("best-score");
const messageDisplay = document.getElementById("message");

const gameDuration = 20;
const targetSize = 78;

let score = 0;
let timeLeft = gameDuration;
let timerId = null;
let bestScore = Number(localStorage.getItem("beat-the-clock-best")) || 0;

bestScoreDisplay.textContent = bestScore;

function updateScore(value) {
  score = value;
  scoreDisplay.textContent = score;
}

function updateTime(value) {
  timeLeft = value;
  timeDisplay.textContent = timeLeft;
}

function moveTarget() {
  const boardWidth = gameBoard.clientWidth;
  const boardHeight = gameBoard.clientHeight;
  const maxX = boardWidth - targetSize;
  const maxY = boardHeight - targetSize;
  const nextX = Math.random() * maxX;
  const nextY = Math.random() * maxY;

  target.style.left = `${nextX + targetSize / 2}px`;
  target.style.top = `${nextY + targetSize / 2}px`;
}

function finishGame() {
  clearInterval(timerId);
  timerId = null;
  target.disabled = true;
  startButton.disabled = false;
  startButton.textContent = "Play Again";

  if (score > bestScore) {
    bestScore = score;
    localStorage.setItem("beat-the-clock-best", String(bestScore));
    bestScoreDisplay.textContent = bestScore;
    messageDisplay.textContent = `Time's up. New high score: ${score}!`;
    return;
  }

  messageDisplay.textContent = `Time's up. You scored ${score}. Try to beat ${bestScore}.`;
}

function startGame() {
  clearInterval(timerId);
  updateScore(0);
  updateTime(gameDuration);
  target.disabled = false;
  startButton.disabled = true;
  messageDisplay.textContent = "Go! Click the orb before the timer ends.";
  moveTarget();

  timerId = setInterval(() => {
    updateTime(timeLeft - 1);

    if (timeLeft <= 0) {
      finishGame();
    }
  }, 1000);
}

startButton.addEventListener("click", startGame);

target.addEventListener("click", () => {
  if (timerId === null) {
    return;
  }

  updateScore(score + 1);
  messageDisplay.textContent = "Nice hit. Keep going.";
  moveTarget();
});
