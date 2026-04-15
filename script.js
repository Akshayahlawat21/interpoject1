// ═══════════════════════════════════════════════════════════
// 🎮 MATH QUEST — GAME LOGIC
// ═══════════════════════════════════════════════════════════

let score = 0;
let level = 1;
let progress = 0;
let correctAnswer = 0;
let timerInterval;
let globalTimeLeft = 0;
let isPaused = false;
let gameStarted = false;

let health = 5;
let correctStreak = 0;

// DOM
const questionEl = document.getElementById("question");
const options = document.querySelectorAll(".option");
const scoreEl = document.getElementById("score");
const progressBar = document.getElementById("progressBar");
const starsEl = document.getElementById("stars");
const levelEl = document.getElementById("level");
const character = document.getElementById("character");
const timerEl = document.getElementById("timer");

// 😀 character
const happyImg = "images/happy.png";
const sadImg = "images/sad.png";

// 🎨 BACKGROUNDS
let backgrounds = [
  "images/bg1.jpg",
  "images/bg2.jpg",
  "images/bg3.jpg",
  "images/bg4jpg.jpg",
  "images/bg5.jpg"
];

function updateBackgroundImage() {
  let index = Math.floor((level - 1) / 2) % backgrounds.length;
  document.body.style.backgroundImage = `url(${backgrounds[index]})`;
  document.body.style.backgroundSize = "cover";
  document.body.style.backgroundPosition = "center";
}

function setStartBackground() {
  let randomBg = backgrounds[Math.floor(Math.random() * backgrounds.length)];
  document.getElementById("startScreen").style.backgroundImage = `url(${randomBg})`;
  document.getElementById("startScreen").style.backgroundSize = "cover";
  document.getElementById("startScreen").style.backgroundPosition = "center";
}

function setHappy() {
  character.src = happyImg;
}

function setSad() {
  character.src = sadImg;
  setTimeout(() => {
    character.src = happyImg;
  }, 900);
}

// 🔊 Sound toggle
let soundOn = true;

function toggleSound() {
  soundOn = !soundOn;
  SoundEngine.muted = !soundOn;

  const btn = document.getElementById("soundToggleBtn");
  btn.innerText = soundOn ? "🔊 Sound: ON" : "🔇 Sound: OFF";
  SoundEngine.playClick();
}

// 📳 shake
function shakeScreen() {
  document.body.classList.add("shake");
  setTimeout(() => document.body.classList.remove("shake"), 300);
}

// ⭐ stars
function updateStars() {
  if (score < 3) starsEl.innerText = "⭐";
  else if (score < 6) starsEl.innerText = "⭐ ⭐";
  else starsEl.innerText = "⭐ ⭐ ⭐";
}

// ❤️ health
function updateHealth() {
  let hearts = "";
  for (let i = 0; i < health; i++) hearts += "❤️";
  document.getElementById("health").innerText = hearts;
}

// 🎉 popup
function showLevelUp() {
  const popup = document.getElementById("levelPopup");
  popup.style.display = "block";

  // Play level up sound + Three.js effect
  SoundEngine.playLevelUp();
  ThreeBg.triggerLevelUpEffect();

  setTimeout(() => popup.style.display = "none", 1500);
}

// 💾 high score
let highScore = localStorage.getItem("highScore") || 0;
document.getElementById("highScore").innerText = highScore;
document.getElementById("highScoreDisplay").innerText = "High Score: " + highScore;

// ⏱️ timer scaling
function getTimeByLevel() {
  if (level <= 5) return 15;
  else if (level <= 10) return 12;
  else if (level <= 15) return 8;
  else return 4;
}

function startTimer() {
  globalTimeLeft = getTimeByLevel();
  resumeTimer();
}

function resumeTimer() {
  timerEl.innerText = globalTimeLeft;
  timerEl.style.color = globalTimeLeft <= 3 ? "#ff4444" : "";

  clearInterval(timerInterval);

  timerInterval = setInterval(() => {
    globalTimeLeft--;
    timerEl.innerText = globalTimeLeft;

    // Timer warning — red color + sound for last 3 seconds
    if (globalTimeLeft <= 3) {
      timerEl.style.color = "#ff4444";
      if (globalTimeLeft > 0) SoundEngine.playTimerTick();
    } else {
      timerEl.style.color = "";
    }

    if (globalTimeLeft <= 0) {
      clearInterval(timerInterval);

      health--;
      updateHealth();

      shakeScreen();
      setSad();
      SoundEngine.playWrong();
      ThreeBg.triggerWrongEffect();

      if (health <= 0) {
        gameOver();
        return;
      }

      newQuestion();
    }
  }, 1000);
}

// 💀 game over
function gameOver() {
  gameStarted = false;
  clearInterval(timerInterval);

  document.getElementById("retryBtn").style.display = "block";

  document.getElementById("feedbackMsg").innerText =
    "😖 Game Over! Try again!";

  SoundEngine.playGameOver();

  // ✅ update high score
  if (score > highScore) {
    highScore = score;
    localStorage.setItem("highScore", highScore);
    document.getElementById("highScore").innerText = highScore;
    document.getElementById("highScoreDisplay").innerText = "High Score: " + highScore;
  }
}

// ▶️ start
function startGame() {
  gameStarted = true;
  document.getElementById("startScreen").style.display = "none";

  SoundEngine.playStart();
  updateBackgroundImage();

  newQuestion();
}

// Feedback message
function showFeedback(isCorrect) {
  const msg = document.getElementById("feedbackMsg");

  if (isCorrect) {
    msg.innerText = "🎉 Correct!";
    msg.style.color = "#00ff88";
  } else {
    msg.innerText = "❌ Better luck next time!";
    msg.style.color = "#ff6b6b";
  }

  setTimeout(() => {
    msg.innerText = "";
  }, 1000);
}

// 🔁 restart
function restartGame() {
  score = 0;
  level = 1;
  progress = 0;
  health = 5;
  correctStreak = 0;
  gameStarted = true;

  document.getElementById("retryBtn").style.display = "none";
  document.getElementById("feedbackMsg").innerText = "";
  levelEl.innerText = level;
  scoreEl.innerText = score;
  progressBar.style.width = "0%";

  updateHealth();
  updateBackgroundImage();
  SoundEngine.playStart();

  newQuestion();
}

// 🧠 question
function newQuestion() {
  // Unlock operations as levels progress
  let ops = ["+"];
  if (level >= 2) ops.push("−");
  if (level >= 5) ops.push("×");
  if (level >= 7) ops.push("÷");

  const op = ops[Math.floor(Math.random() * ops.length)];
  let a, b;

  switch (op) {
    case "+":
      a = Math.floor(Math.random() * 10) + 1;
      b = Math.floor(Math.random() * 10) + 1;
      correctAnswer = a + b;
      break;

    case "−":
      // Ensure a >= b so answer is never negative
      a = Math.floor(Math.random() * 10) + 2;
      b = Math.floor(Math.random() * a) + 1;
      correctAnswer = a - b;
      break;

    case "×":
      a = Math.floor(Math.random() * 10) + 1;
      b = Math.floor(Math.random() * 10) + 1;
      correctAnswer = a * b;
      break;

    case "÷":
      // Generate clean division (no decimals)
      b = Math.floor(Math.random() * 9) + 1;            // divisor 1-9
      correctAnswer = Math.floor(Math.random() * 10) + 1; // quotient 1-10
      a = b * correctAnswer;                              // dividend
      break;
  }

  questionEl.innerText = `${a} ${op} ${b} = ?`;

  let answers = [correctAnswer];

  // 3 options
  while (answers.length < 3) {
    let val = correctAnswer + Math.floor(Math.random() * 7) - 3;
    if (!answers.includes(val) && val >= 0) {
      answers.push(val);
    }
  }

  answers.sort(() => Math.random() - 0.5);

  options.forEach((btn, i) => {
    btn.innerText = answers[i];

    btn.onclick = () => {
      if (answers[i] === correctAnswer) {
        score++;
        progress += 20;
        correctStreak++;
        setHappy();

        // 🔊 Sound + 🎮 Three.js
        SoundEngine.playCorrect();
        ThreeBg.triggerCorrectEffect();
        showFeedback(true);

        if (correctStreak === 5) {
          health++;
          correctStreak = 0;
          SoundEngine.playHealthGain();
        }

      } else {
        progress -= 10;
        health--;
        correctStreak = 0;

        setSad();
        shakeScreen();

        // 🔊 Sound + 🎮 Three.js
        SoundEngine.playWrong();
        ThreeBg.triggerWrongEffect();
        showFeedback(false);
      }

      updateHealth();

      if (health <= 0) {
        gameOver();
        return;
      }

      progress = Math.max(0, Math.min(100, progress));

      if (progress >= 100) {
        level++;
        progress = 0;

        levelEl.innerText = level;
        showLevelUp();
        updateBackgroundImage();
      }

      scoreEl.innerText = score;
      progressBar.style.width = progress + "%";

      updateStars();
      newQuestion();
    };
  });

  startTimer();
}

// ── Add hover sounds to all buttons ──
document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll("button").forEach(btn => {
    btn.addEventListener("mouseenter", () => {
      SoundEngine.playClick();
    });
  });
});

// ── INIT ──
updateHealth();
setStartBackground();
ThreeBg.init();

// ── PAUSE LOGIC (VISIBILITY CHANGE) ──
document.addEventListener("visibilitychange", () => {
  if (document.hidden) {
    if (gameStarted && health > 0) {
      isPaused = true;
      clearInterval(timerInterval);
      const pauseScreen = document.getElementById("pauseScreen");
      if(pauseScreen) pauseScreen.style.display = "flex";
    }
  } else {
    if (isPaused) {
      isPaused = false;
      const pauseScreen = document.getElementById("pauseScreen");
      if(pauseScreen) pauseScreen.style.display = "none";
      resumeTimer();
    }
  }
});