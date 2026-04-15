# 🎮 Math Quest

Math Quest is a visually stunning, interactive math puzzle game designed to make learning fun! It features beautiful 3D backgrounds powered by Three.js, a modern glassmorphism UI, and synthesized Web Audio API sound effects. Try to answer equations correctly, maintain your health, and level up to unlock more complex operations!

## ✨ Features

- **Progressive Difficulty**: Start with basic addition (Level 1) and gradually unlock subtraction, multiplication, and division as you advance through the levels. 
- **3D Animated Backgrounds**: A captivating background powered by **Three.js** featuring floating geometric shapes, dynamic lighting, and soothing pastel theme colors that transition with each level.
- **Reactive Environments**:
  - ✅ Correct answers boost the glowing emission of floating 3D shapes.
  - ❌ Wrong answers flash the shapes red and jitter them.
  - 🎉 Leveling up triggers a satisfying 3D particle explosion.
- **Synthesized UI Sounds**: All game sounds (correct/wrong chimes, level-up fanfares, timer warnings) are procedurally generated using the **Web Audio API**—no external audio files required!
- **Modern UI/UX**: Designed with a sleek glassmorphism aesthetic, responsive layouts, text animations, and an easily visible health and progress bar.
- **Smart Timer**: The time limit scales dynamically relative to the current level, adding an engaging layer of urgency.

## 🛠️ Built With

- **HTML5 & CSS3** (Flexbox, Backdrop-Filter)
- **Vanilla JavaScript** (Game logic, Web Audio API)
- **Three.js** (3D Environment, Lights, Materials, Animation Loops)
- **Outfit Font** (Modern typography via Google Fonts)

## 🚀 How to Run Locally

You don't need any complex build tools to run Math Quest.

1. Clone the repository:
   ```bash
   git clone https://github.com/Akshayahlawat21/interpoject.git
   ```
2. Navigate into the project folder:
   ```bash
   cd interpoject
   ```
3. Use a local development server (like VS Code's Live Server, or Python's `http.server`) to serve the files:
   ```bash
   # Using Python 3
   python -m http.server 3000
   ```
4. Open your browser and go to `http://127.0.0.1:3000/index.html`.

## 🕹️ Gameplay Mechanics

- **Operations Unlocked**:
  - Level 1: ➕ Addition
  - Level 2+: ➕ ➖ Subtraction
  - Level 5+: ➕ ➖ ✖️ Multiplication
  - Level 7+: ➕ ➖ ✖️ ➗ Division (always clean, whole numbers!)
- **Health System**: You start with 5 hearts. Answer wrong or run out of time, and you lose a heart. 
- **Health Bonus**: Get a streak of 5 correct answers in a row to earn a bonus heart.
- **Score System**: The score never goes down! Keep answering correctly and watch your High Score rise. Progress through 100% of a level's progress bar to hit the next stage.
