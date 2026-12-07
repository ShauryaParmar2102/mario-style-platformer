# 🚀 Planet Quest

**Version 2.0 — A Space Adventure**

Planet Quest is a 2D side-scrolling platformer developed using JavaScript, HTML5 Canvas and CSS. Explore four unique planets, collect coins, defeat enemies, activate checkpoints and overcome increasingly difficult challenges.

This project was originally developed by following a platformer tutorial and has since been extended into a multi-level space adventure featuring custom environments, animations, soundtracks and gameplay systems.

## 🚀 Features

### 🎮 Gameplay

- 🕹️ Player movement and jumping
- 🏃 Standing and running animations
- ↔️ Left and right-facing sprite animations
- 🌍 Horizontal world scrolling
- 🏔️ Parallax background scrolling
- 🧱 Dynamic platform generation
- 🍄 Goomba enemies
- 🐢 Koopa Troopa enemies
- 🪙 Collectible coins
- 🔄 Enemy patrol movement and directional animations
- 💥 Enemy collision and stomping mechanics
- 🛡️ Koopa shell transformations
- 💯 Score tracking system
- 💫 Player defeat animations
- 🏆 Player victory animations
- 🏁 Finish flags and victory messages
- ❌ Game-over detection
- 🚩 Checkpoint and respawn system
- 🕳️ Death pit detection
- 📊 Level progress bars
- 🎯 Progressive level difficulty

### 🖥️ Menus and User Interface

- 🚀 Custom space-themed main menu
- 📖 Instructions screen
- 🗺️ Interactive world map
- 🔒 Level unlocking system
- ✅ Level completion tracking
- ⏸️ Pause and resume functionality
- 🔁 Restart level functionality
- 🌍 Return to world map
- 🏠 Return to main menu
- 🗑️ Reset game progression
- 💾 Persistent level progression using localStorage
- 🎵 Music toggle

### 🔊 Audio

- Main menu soundtrack
- Individual planetary soundtracks
- Jumping sound effects
- Coin collection sound effects
- Enemy stomping sound effects
- Player defeat sound effects
- Victory sound effects
- Falling sound effects

## 🪐 Explore Four Unique Planets

| Level | Planet            | Difficulty |  Distance |
| ----- | ----------------- | ---------- | --------: |
| 1     | 🌍 Alien Planet   | Easy       | 15,000 px |
| 2     | 🏜️ Desert Planet | Medium     | 18,000 px |
| 3     | ❄️ Frozen Planet  | Hard       | 20,000 px |
| 4     | 🌋 Volcano Planet | Very Hard  | 25,000 px |

Each planet features its own environment, soundtrack, platform textures, enemy speeds, ground gaps and checkpoint configuration.

Players must complete each planet to unlock the next one.

## 🛠️ Technologies Used

![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![Git](https://img.shields.io/badge/Git-F05032?style=for-the-badge&logo=git&logoColor=white)
![GitHub](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white)
![VS Code](https://img.shields.io/badge/VS_Code-007ACC?style=for-the-badge&logo=visualstudiocode&logoColor=white)
![Netlify](https://img.shields.io/badge/Netlify-00C7B7?style=for-the-badge&logo=netlify&logoColor=white)
![HTML5 Canvas](https://img.shields.io/badge/HTML5_Canvas-E34F26?style=for-the-badge&logo=html5&logoColor=white)


## ⌨️ Controls

| Key   | Action                            |
| ----- | --------------------------------- |
| A     | Move left                         |
| D     | Move right                        |
| W     | Jump                              |
| ESC   | Pause / Resume                    |
| P     | Pause / Resume                    |
| Mouse | Navigate menus and select planets |

## 🏆 Scoring System

| Action               | Points |
| -------------------- | -----: |
| Stomp a Goomba       |   +100 |
| Stomp a Koopa Troopa |   +200 |
| Collect a coin       |    +50 |

## 🎯 Game Objective

Travel across four planets, jump across platforms, collect coins, defeat enemies and avoid falling into death pits.

Reach the finish flag on each planet to complete the level and unlock the next destination.

Activate checkpoints throughout each level to save your respawn location. If the player is defeated after activating a checkpoint, they can continue from that location instead of restarting the entire level.

Complete all four planets to finish the game.

## 💾 Saved Progression

Level completion is automatically saved using the browser's localStorage API.

Players can close the game and return later without losing their completed levels.

The Reset Progress button on the world map allows players to clear their saved progression and begin a new adventure.

## 🧩 Game Architecture

The game uses a reusable gameplay engine and separate JavaScript files to organise different systems.

| File           | Responsibility                                          |
| -------------- | ------------------------------------------------------- |
| index.js       | Core gameplay, physics, enemies and collision detection |
| mainMenu.js    | Main menu, instructions and menu music                  |
| worldMap.js    | Planet selection, level unlocking and progression       |
| levels.js      | Level configurations, environments and soundtracks      |
| pauseMenu.js   | Pause, resume and restart functionality                 |
| checkpoints.js | Checkpoint placement, activation and respawning         |
| index.html     | Game interface and canvas                               |

The reusable level configuration system allows new planets to be introduced without duplicating the core gameplay engine.

## 📂 Project Structure

```text
javascript-platformer/
├── enemies/
├── lose_sprites/
├── level_assets/
│   ├── desert/
│   │   ├── background.png
│   │   ├── hills.png
│   │   └── platform.png
│   ├── frozen/
│   │   ├── background.png
│   │   ├── hills.png
│   │   └── platform.png
│   └── volcano/
│       ├── background.png
│       ├── hills.png
│       └── platform.png
├── sounds/
├── background.png
├── hills.png
├── platform.png
├── platformSmallTall.png
├── spriteRunLeft.png
├── spriteRunRight.png
├── spriteStandLeft.png
├── spriteStandRight.png
├── index.html
├── index.js
├── mainMenu.js
├── worldMap.js
├── levels.js
├── pauseMenu.js
├── checkpoints.js
└── README.md
```

## 💻 Running the Game

1. Clone or download the repository.
2. Open the project folder in Visual Studio Code.
3. Install the Live Server extension.
4. Right-click `index.html`.
5. Select **Open with Live Server**.
6. Click **Play Game**.
7. Select an available planet and begin your adventure!

## 📚 Skills Practised/Learned

- Object-oriented programming
- JavaScript classes and constructors
- HTML5 Canvas rendering
- Sprite animation and image manipulation
- Collision detection
- Gravity and movement physics
- Keyboard and mouse event handling
- Arrays and objects
- Dynamic object generation
- Procedural platform generation
- Game state management
- Level configuration systems
- Checkpoint and respawn systems
- User interface development
- Asynchronous image loading
- Promises and async/await
- Audio management
- Browser localStorage
- Reusable code
- Code documentation and organisation
- Gameplay testing
- Debugging and problem-solving
- Git and GitHub version control

## 📸 Gameplay Screenshots

### 🏠 Main Menu
<img width="1280" height="723" alt="Main Menu" src="https://github.com/user-attachments/assets/230f8b95-27f9-4e22-a2cc-f84bc6b620bc" />

### 📖 Instructions
<img width="1297" height="737" alt="Instructions" src="https://github.com/user-attachments/assets/f2ab1b92-b42f-4e00-914b-17600cc23d23" />

### 🗺️ World Map
<img width="1282" height="722" alt="World Map" src="https://github.com/user-attachments/assets/4654f2c5-dcaf-4955-aeb4-6b55674ac932" />

### 👽 Alien Planet
<img width="1285" height="722" alt="Alien Planet" src="https://github.com/user-attachments/assets/1fbedade-9b2b-4817-ba9a-c0a07e85f5f3" />

### 🏜️ Desert Planet
<img width="1282" height="721" alt="Desert Planet" src="https://github.com/user-attachments/assets/330cbed3-8fcd-423f-8b37-82b186bd699b" />

### ❄️ Frozen Planet
<img width="1280" height="726" alt="Frozen Planet" src="https://github.com/user-attachments/assets/2220491d-f0ef-43d8-a391-dd16f422b185" />

### 🌋 Volcano Planet
<img width="1282" height="722" alt="Volcano Planet" src="https://github.com/user-attachments/assets/9d98717a-105c-49c6-89bb-772a725c4f15" />



## 📋 Version History

### Version 1.0

- Core platformer gameplay
- Player movement and animations
- Enemies and combat mechanics
- Coin collection and scoring
- Dynamic platform generation
- Victory and defeat animations

### Version 2.0 — Planet Quest

- Four unique playable planets
- Redesigned space-themed main menu
- Interactive world map
- Level unlocking and saved progression
- Individual planetary environments and soundtracks
- Checkpoint and respawn system
- Pause and restart menus
- Reset progression functionality
- Improved jumping and collision detection
- Level progress indicators
- Improved code organisation and documentation

## 🔮 Future Improvements

Planet Quest is a completed playable project. Potential future updates include:

- 🪐 Additional planets
- 👹 Boss battles
- 🏅 High-score leaderboard
- 🎭 Character selection
- 🎮 Controller support
- 🆕 New Game Option

## 👨‍💻 Author

**Made by Shaurya Parmar**

