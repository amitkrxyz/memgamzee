const boxes = document.querySelectorAll(".box");
const body = document.querySelector("body");
const scoreText = document.querySelector("#score");
const hiScoreText = document.querySelector("#hi-score");
const levelText = document.querySelector("#level");
const resetBtn = document.querySelector("#reset-btn");
const resetIcon = document.querySelector("#reset-icon");
let initialTime = 0;
let level = 1;

resetBtn.addEventListener("click", () => {
  resetIcon.classList.add("rotate-div");
  resetScore();
  resetListener();
  resetGame();
  resetIcon.addEventListener("animationend", () => {
    resetIcon.classList.remove("rotate-div");
  });
});

const nums = [1, 2, 3, 4, 5];
var hideTimeout;
let currentNum = 1;
let score = 0;
let timeToHide = 0;

updateScore()
resetListener();
resetGame();

function updateScore() {
  scoreText.textContent = `Score: ${score.toFixed(2)}`
  if (score > localStorage.getItem("hi-score")) {
    localStorage.setItem("hi-score", score)
  }
  const hiScore = +localStorage.getItem("hi-score") 
  hiScoreText.textContent = `Hi-Score: ${hiScore.toFixed(2)}`
}

function revealAnswer() {
  boxes.forEach((e) => (e.textContent = e.dataset.number));
}

function check() {
  console.log("currentNum", currentNum);

  // clicked on previous right answers
  if (this.dataset.number && this.dataset.number < currentNum) {
    return;
  }
  // correct answer
  else if (this.dataset.number == currentNum) {
    this.classList.add("green");
    this.textContent = this.dataset.number;
    
    // won
    if (currentNum == 5) {
      body.classList.add("green");
      let scoreIncr = 10 - ((Date.now() / 1000) - initialTime);
      if (scoreIncr < 0) scoreIncr = 0;
      score += scoreIncr;
      level++
      updateScore()
      currentNum = 0;
      hideTimeout = 0;
      resetListener();
      setTimeout(resetGame, 1000);
    }
    currentNum++;

  } 
  // lose
  else {
    this.classList.add("red");
    body.classList.add("red");
    revealAnswer();
    if (!this.dataset.number) {
      this.textContent = "💩";
    }
    console.log("wrong");
    resetScore();
    resetListener();
    setTimeout(resetGame, 1000);
  }
  hideTimeout += 60;
  updateScore()
}

function resetScore() {
  currentNum = 1;
  score = 0;
  level = 1
  timeToHide = 0;
  updateScore()
}

function resetListener() {
  clearTimeout(hideTimeout);
  boxes.forEach((e) => {
    e.removeEventListener("click", check);
  });
}

function resetGame() {
  boxes.forEach((e) => {
    e.textContent = "";
    e.dataset.number = "";
    e.classList.add("red");
    e.classList.remove("green");
    body.classList.remove("red");
    body.classList.remove("green");
  });
  const boxesLocal = Array.from(document.querySelectorAll(".box"));
  for (let n of nums) {
    const index = Math.floor(Math.random() * boxesLocal.length);
    boxesLocal[index].textContent = n.toString();
    boxesLocal[index].dataset.number = n;
    boxesLocal.splice(index, 1);
  }
  levelText.textContent = level

  hideTimeout = setTimeout(() => {
    boxes.forEach((e) => {
      e.textContent = "";
      e.addEventListener("click", check);
      e.classList.remove("red");

      if (currentNum === 1) {
        initialTime = Date.now() / 1000;
      }
    });
    console.log("start");
  }, Math.max(2500 - timeToHide, 100));
}
