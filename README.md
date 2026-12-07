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





\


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

## 📸 Gameplay Screenshot

\<img width="1278" height="718" alt="Planet Quest gameplay" src="[https://github.com/user-attachments/assets/fd8d4359-ca15-46f9-88d5-126c4e435428](https://github.com/user-attachments/assets/fd8d4359-ca15-46f9-88d5-126c4e435428)" />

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

- 🎬 End credits scene
- ⚡ Power-ups
- 🪐 Additional planets
- 👹 Boss battles
- 🏅 High-score leaderboard
- 🎭 Character selection
- 🎮 Controller support

## 👨‍💻 Author

**Made by Shaurya Parmar**

