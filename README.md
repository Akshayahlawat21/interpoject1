# 🎮 Math Quest (Kid-Friendly Nature Theme)

Math Quest is a visually stunning, interactive math puzzle game designed to make learning fun for kids! It features a beautiful 3D nature background powered by Three.js complete with moving clouds, a modern wooden-tablet UI, and synthesized Web Audio API sound effects. Try to answer equations correctly, maintain your health, and level up to unlock more complex operations!

## ✨ Features

- **Progressive Difficulty**: Start with basic addition (Level 1) and gradually unlock subtraction, multiplication, and division as you advance through the levels. 
- **3D Animated Characters & Environments**: A captivating background powered by **Three.js** featuring floating 3D clouds, a bright blue sky, and 2D animated cartoon characters fully integrated into the 3D scene using custom shaders.
- **Smart Pause & Resume**: Changing tabs or switching apps? The game instantly pauses automatically to save your timer, health, and progress!
- **Fully Mobile Responsive**: Play effortlessly on any mobile device. The layout, Three.js field of view, and buttons adapt dynamically to any screen width.
- **Kid-Friendly UI**: Designed with a bright, tactile wooden-tablet aesthetic and colorful buttons for maximum engagement.
- **Synthesized UI Sounds**: All game sounds (correct/wrong chimes, level-up fanfares, timer warnings) are procedurally generated using the **Web Audio API**—no external audio files required!
- **Smart Timer**: The time limit scales dynamically relative to the current level, adding an engaging layer of urgency.

## 🛠️ Built With

- **HTML5 & CSS3** (Flexbox, Media Queries)
- **Vanilla JavaScript** (Game logic, Event Listeners, Web Audio API)
- **Three.js** (3D Environment, Custom Shader Materials, Sprites)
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
