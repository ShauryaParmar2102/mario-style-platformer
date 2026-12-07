
// Stores the configurations for all four levels
// ==================================================

const levelConfigurations = {

    // ==================================================
    // LEVEL 1 - ALIEN PLANET
    // Difficulty: Easy
    // ==================================================

    1: {
        name: 'Alien Planet',
        difficulty: 'Easy',
        finishDistance: 15000,
        checkpointDistances: [4000, 8000, 12000, 16000],
        groundGap: 100,
        enemySpeed: 2,
        music: './sounds/alienPlanet.mp3',
        assets: {
            background: './background.png',
            hills: './hills.png',
            platform: './platform.png'
        }
    },

    
    // ==================================================
    // LEVEL 2 - DESERT PLANET
    // Difficulty: Medium
    // ==================================================

    2: {
        name: 'Desert Planet',
        difficulty: 'Medium',
        finishDistance: 18000,
        checkpointDistances: [4000, 8000, 12000, 16000],
        groundGap: 120,
        enemySpeed: 2.5,
        music: './sounds/desertPlanet.mp3',
        assets: {
            background: './level_assets/desert/background.png',
            hills: './level_assets/desert/hills.png',
            platform: './level_assets/desert/platform.png'
        }
    },

    // ==================================================
    // LEVEL 3 - FROZEN PLANET
    // Difficulty: Hard
    // ==================================================

    3: {
        name: 'Frozen Planet',
        difficulty: 'Hard',
        finishDistance: 20000,
        checkpointDistances: [4000, 8000, 12000, 16000],
        groundGap: 140,
        enemySpeed: 3,
        music: './sounds/frozenPlanet.mp3',
        assets: {
            background: './level_assets/frozen/background.png',
            hills: './level_assets/frozen/hills.png',
            platform: './level_assets/frozen/platform.png'
        }
    },

    // ==================================================
    // LEVEL 4 - VOLCANO PLANET
    // Difficulty: Very Hard
    // ==================================================

    4: {
        name: 'Volcano Planet',
        difficulty: 'Very Hard',
        finishDistance: 25000,
        checkpointDistances: [4000, 8000, 12000, 16000],
        groundGap: 160,
        enemySpeed: 3.5,
        music: './sounds/volcanoPlanet.mp3',
        assets: {
            background: './level_assets/volcano/background.png',
            hills: './level_assets/volcano/hills.png',
            platform: './level_assets/volcano/platform.png'
        }
    }
}

// ==================================================
// LEVEL MUSIC STATE
// ==================================================

// Stores the current level's background music
let levelMusic = null

// ==================================================
// CURRENT LEVEL CONFIGURATION
// ==================================================

// Returns the selected level's configuration
function getCurrentLevel() {
    return levelConfigurations[currentLevelId]
}

// ==================================================
// PLAY LEVEL MUSIC
// ==================================================

// Loads and plays the current level's soundtrack
function playLevelMusic() {

    // Stops any previous level music
    stopLevelMusic()

    // Gets the selected level
    const level = getCurrentLevel()

    // Loads the level's soundtrack
    levelMusic = new Audio(level.music)

    // Loops the soundtrack
    levelMusic.loop = true

    // Sets the music volume to 25 percent
    levelMusic.volume = 0.25

    // Prevents music playback when muted
    if (musicMuted) return

    // Plays the music and handles playback errors
    levelMusic.play().catch(error => {
        console.error('Level music failed:', error)
    })
}

// ==================================================
// STOP LEVEL MUSIC
// ==================================================

// Stops the current level's soundtrack
function stopLevelMusic() {

    // Checks whether a soundtrack exists
    if (levelMusic) {

        // Stops the soundtrack
        levelMusic.pause()

        // Resets the playback position
        levelMusic.currentTime = 0

        // Clears the current soundtrack
        levelMusic = null
    }
}

// ==================================================
// LEVEL ASSET LOADING (LEVEL DESIGN)
// ==================================================

// Loads the asset's for the selected level
async function loadLevelAssets() {

    // Gets the selected level configuration
    const level = getCurrentLevel()

    // Creates the level images
    const levelBackground = new Image()
    const levelHills = new Image()
    const levelPlatform = new Image()

    // Assigns the image paths (level design)
    levelBackground.src = level.assets.background
    levelHills.src = level.assets.hills
    levelPlatform.src = level.assets.platform

    // Waits for all images to finish loading and decoding
    await Promise.all([
        levelBackground.decode(),
        levelHills.decode(),
        levelPlatform.decode()
    ])

    // Returns the loaded images
    return {
        background: levelBackground,
        hills: levelHills,
        platform: levelPlatform
    }
}

// ==================================================
// REFERENCE NOTES - ASYNC AND AWAIT
// ==================================================

// async - Allows a function to use await and returns a Promise.

// await - Waits for an asynchronous operation to finish
// before continuing inside the function.

// In this game, async and await ensure that the selected
// planet's images finish loading before gameplay begins.

// Await pauses the function, not the entire game.