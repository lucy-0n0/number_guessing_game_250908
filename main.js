let computerNum = 0;
let playButton = document.getElementById("play-button");
let resetButton = document.querySelector(".button-reset");
let userInput = document.querySelector("#user-input");
let resultAreaImg = document.querySelector(".main-img");
let resultText = document.querySelector(".result-text");
let chanceArea = document.getElementById("chance-area");
let gameOver = false;
let chances = 5;
let userValueList = [];

playButton.addEventListener("click", play);
resetButton.addEventListener("click", reset);
userInput.addEventListener("focus", () => (userInput.value = ""));

function pickRandomNum() {
  computerNum = Math.floor(Math.random() * 100) + 1;
  console.log('정답', computerNum);
}

function play() {
  const userValue = parseInt(userInput.value);

  if (isNaN(userValue)) {
    resultText.textContent = "숫자를 입력해 주세요!";
    return;
  }

  if (userValue < 1 || userValue > 100) {
    resultText.textContent = "1부터 100사이 숫자를 입력해 주세요!";
    return;
  }

  if (userValueList.includes(userValue)) {
    resultText.textContent = "이미 입력한 숫자입니다. 다른 숫자를 입력해 주세요.";
    return;
  }

  chances--;
  chanceArea.innerHTML = `남은 기회:${chances}`;
  userValueList.push(userValue);

  if (userValue < computerNum) {
    resultAreaImg.src = "https://media.giphy.com/media/v1.Y2lkPWVjZjA1ZTQ3amE1ZzN1bjZoZHA3MGQ0MGRwZG85bGRhYTd1cTNmNXUweWM5aDU2ZyZlcD12MV9naWZzX3NlYXJjaCZjdD1n/WfJyRpgey7o6HQi4Kk/giphy.gif";
    resultText.textContent = "Up!";
  } else if (userValue > computerNum) {
    resultAreaImg.src = "https://media.giphy.com/media/v1.Y2lkPWVjZjA1ZTQ3OTZwdWxhbjFvNHFzN3FoYXc2eGl5am1rZDIwaHZheWo5d3Iwb3VvciZlcD12MV9naWZzX3NlYXJjaCZjdD1n/19gjcpEUzbIRJ5OpcQ/giphy.gif";
    resultText.textContent = "Down!";
  } else {
    resultAreaImg.src = "https://media.giphy.com/media/v1.Y2lkPWVjZjA1ZTQ3dmRhZWZxeXAxMHE3bTB2M21rYXd4c2wwcGR2ODF1MzIxc2ZxMzZiZCZlcD12MV9naWZzX3JlbGF0ZWQmY3Q9Zw/fJze6VSkGVYPR5q40i/giphy.gif";
    resultText.textContent = "정답!";
    gameOver = true;
  }

  if (chances <= 0) {
    gameOver = true;
  }

  if (gameOver) {
    playButton.disabled = true;
  }
}

function reset() {
  pickRandomNum();
  userInput.value = "";
  resultAreaImg.src = "https://media.giphy.com/media/v1.Y2lkPWVjZjA1ZTQ3ZWg4ZWV6cWd5dGlwNXZocDB2ZjQ2ZDBjOTh3MjBqbXA1eXpncWh5diZlcD12MV9naWZzX3JlbGF0ZWQmY3Q9Zw/2xpAaitgdf2QjDKNGf/giphy.gif";
  resultText.textContent = "이제 시작해 볼까요?";
  gameOver = false;
  playButton.disabled = false;
  chances = 5;
  chanceArea.innerHTML = `남은 기회:${chances}`;
  userValueList = [];
}

pickRandomNum();