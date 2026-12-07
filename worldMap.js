// ==================================================
// LEVEL LOADING STATE
// ==================================================

// Prevents multiple level selections while assets are loading
let levelLoading = false

// ==================================================
// WORLD MAP PLANET CONFIGURATIONS
// ==================================================

// Stores the planets displayed on the world map

// ==================================================
// LEVEL 1 - ALIEN PLANET
// ==================================================
const worldPlanets = [
    {
        id: 1,
        name: 'Alien Planet',
        x: 150,
        y: 290,
        radius: 62,
        color: '#48a7bf',
        ready: true
    },

// ==================================================
// LEVEL 2 - DESERT PLANET
// ==================================================
    {
        id: 2,
        name: 'Desert Planet',
        x: 390,
        y: 230,
        radius: 62,
        color: '#d79246',
        ready: true
    },

// ==================================================
// LEVEL 3 - FROZEN PLANET
// ==================================================
    {
        id: 3,
        name: 'Frozen Planet',
        x: 630,
        y: 290,
        radius: 62,
        color: '#a4d9f0',
        ready: true
    },
// ==================================================
// LEVEL 4 - VOLCANO PLANET
// ==================================================
    {
        id: 4,
        name: 'Volcano Planet',
        x: 870,
        y: 230,
        radius: 62,
        color: '#c64c37',
        ready: true
    }
]

// ==================================================
// CURRENT LEVEL AND PROGRESSION STATE
// ==================================================

// Tracks the currently selected level
let currentLevelId = 1

// Stores completed levels
let completedLevels = []

// ==================================================
// LOAD SAVED LEVEL PROGRESSION
// ==================================================

// Loads saved level progression
try {
    completedLevels = JSON.parse(
        localStorage.getItem('completedLevels') || '[]'
    )

    if (!Array.isArray(completedLevels)) {
        completedLevels = []
    }
} catch (error) {
    console.error('Unable to load progression:', error)
    completedLevels = []
}

// ==================================================
// MAIN MENU BUTTON CONFIGURATION
// ==================================================

// Stores the Main Menu button
const worldMapBackButton = {
    x: 30,
    y: 490,
    width: 220,
    height: 55
}

// ==================================================
// RESET PROGRESS BUTTON CONFIGURATION
// ==================================================

const resetProgressButton = {
    x: 270,
    y: 490,
    width: 250,
    height: 55
}

// ==================================================
// LEVEL UNLOCKING
// ==================================================

// Checks whether a level has been unlocked
function isLevelUnlocked(levelId) {

    return levelId === 1 ||
        completedLevels.includes(levelId - 1)
}

// ==================================================
// SAVE COMPLETED LEVEL AND PROGRESSION
// ==================================================

// Saves a completed level
function completeLevel(levelId) {

    // Prevents duplicate completed levels
    if (!completedLevels.includes(levelId)) {
        completedLevels.push(levelId)
    }

    // Saves progression in the browser
    try {
        localStorage.setItem(
            'completedLevels',
            JSON.stringify(completedLevels)
        )
    } catch (error) {
        console.error('Unable to save progression:', error)
    }
}

// ==================================================
// PLANET FLOATING ANIMATION
// ==================================================

// Calculates the animated vertical position
function getPlanetY(planet) {

    return planet.y +
        Math.sin(menuFrame * 0.025 + planet.id) * 8
}

// ==================================================
// PLANET HOVER DETECTION
// ==================================================

// Checks whether the mouse is over a planet
function isPlanetHovered(planet) {

    const distanceX = menuMouseX - planet.x
    const distanceY = menuMouseY - getPlanetY(planet)

    return Math.hypot(distanceX, distanceY) <= planet.radius
}

// ==================================================
// DRAW INDIVIDUAL PLANETS
// ==================================================

// Draws an individual planet
function drawWorldPlanet(planet) {

    c.save()

    // Checks the planet's current status
    const unlocked = isLevelUnlocked(planet.id)
    const completed = completedLevels.includes(planet.id)
    const hovered = isPlanetHovered(planet)

    // Calculates the planet's animated position
    const planetY = getPlanetY(planet)

    // Creates a glowing effect around available planets
    c.shadowColor = planet.color
    c.shadowBlur = hovered && unlocked && planet.ready
        ? 40
        : 15

    // Creates a spherical gradient
    const gradient = c.createRadialGradient(
        planet.x - 20,
        planetY - 25,
        5,
        planet.x,
        planetY,
        planet.radius
    )

    gradient.addColorStop(0, '#ffffff')
    gradient.addColorStop(0.35, planet.color)
    gradient.addColorStop(1, '#14263d')

    // Draws the planet
    c.fillStyle = gradient
    c.beginPath()

    c.arc(
        planet.x,
        planetY,
        planet.radius,
        0,
        Math.PI * 2
    )

    c.fill()

    // Draws decorative surface markings
    c.save()
    c.clip()

    c.shadowBlur = 0
    c.strokeStyle = 'rgba(0, 0, 0, 0.2)'
    c.lineWidth = 15

    c.beginPath()
    c.ellipse(
        planet.x,
        planetY + 10,
        planet.radius,
        22,
        -0.3,
        0,
        Math.PI * 2
    )

    c.stroke()
    c.restore()

    // Darkens locked planets
    if (!unlocked) {

        c.shadowBlur = 0
        c.fillStyle = 'rgba(0, 0, 0, 0.45)'

        c.beginPath()

        c.arc(
            planet.x,
            planetY,
            planet.radius,
            0,
            Math.PI * 2
        )

        c.fill()
    }

    // Draws the planet outline
    c.shadowBlur = 0

    c.strokeStyle = hovered && unlocked && planet.ready
        ? '#ffffff'
        : planet.color

    c.lineWidth = 3

    c.beginPath()

    c.arc(
        planet.x,
        planetY,
        planet.radius,
        0,
        Math.PI * 2
    )

    c.stroke()

    // Displays the level number or lock
    c.fillStyle = 'white'
    c.font = 'bold 32px Arial'
    c.textAlign = 'center'
    c.textBaseline = 'middle'

    c.fillText(
        unlocked ? planet.id : '🔒',
        planet.x,
        planetY
    )

    // Displays the planet name
    c.font = 'bold 20px Arial'

    c.fillText(
        planet.name,
        planet.x,
        planetY + planet.radius + 30
    )

    // Determines the level status
    let status

    if (completed) {

        status = 'COMPLETED'
        c.fillStyle = '#86efac'

    } else if (!unlocked) {

        status = 'LOCKED'
        c.fillStyle = '#94a3b8'

    } else if (!planet.ready) {

        status = 'COMING SOON'
        c.fillStyle = '#facc15'

    } else {

        status = 'READY TO PLAY'
        c.fillStyle = '#86efac'
    }

    // Displays the level status
    c.font = 'bold 14px Arial'

    c.fillText(
        status,
        planet.x,
        planetY + planet.radius + 55
    )

    c.restore()
}

// ==================================================
// DRAW PLANET CONNECTION PATHS
// ==================================================

// Draws paths connecting the planets
function drawPlanetPaths() {

    c.save()

    c.strokeStyle = '#66829e'
    c.lineWidth = 3
    c.setLineDash([8, 12])

    c.beginPath()

    worldPlanets.forEach((planet, index) => {

        if (index === 0) {
            c.moveTo(planet.x, getPlanetY(planet))
        } else {
            c.lineTo(planet.x, getPlanetY(planet))
        }
    })

    c.stroke()
    c.restore()
}

// ==================================================
// DRAW COMPLETE WORLD MAP
// ==================================================

// Draws the complete world map
function drawWorldMap() {

    // Advances the animation counter
    menuFrame++

    c.save()

    // Reuses the animated main menu background
    drawMenuBackground()

    // Displays the world map heading
    c.fillStyle = '#92ceff'
    c.font = 'bold 48px Arial'
    c.textAlign = 'center'
    c.textBaseline = 'alphabetic'

    c.fillText(
        'WORLD MAP',
        canvas.width / 2,
        75
    )

    // Displays the subtitle
    c.fillStyle = '#c5dce8'
    c.font = '22px Arial'

    c.fillText(
        'Choose your next adventure',
        canvas.width / 2,
        115
    )

    // Draws the connecting paths
    drawPlanetPaths()

    // Draws every planet
    worldPlanets.forEach(planet => {
        drawWorldPlanet(planet)
    })

    // Draws the Main Menu button
    drawMenuButton(
        worldMapBackButton,
        'Main Menu'
    )

    // ==================================================
    // DRAW RESET PROGRESS BUTTON
    // ==================================================

    drawMenuButton(
        resetProgressButton,
        'Reset Progress'
    )

    // Displays the player's progression
    c.fillStyle = '#92ceff'
    c.font = 'bold 20px Arial'
    c.textAlign = 'right'

    c.fillText(
        `Completed: ${completedLevels.length} / ${worldPlanets.length}`,
        canvas.width - 30,
        525
    )

    // Displays a loading overlay while preparing the level
    if (levelLoading) {

        c.fillStyle = 'rgba(0, 0, 0, 0.75)'
        c.fillRect(0, 0, canvas.width, canvas.height)

        c.fillStyle = '#92ceff'
        c.font = 'bold 40px Arial'
        c.textAlign = 'center'

        c.fillText(
            'Loading Planet...',
            canvas.width / 2,
            canvas.height / 2
        )
    }

    c.restore()
}

// ==================================================
// WORLD MAP MOUSE MOVEMENT
// ==================================================

// Handles mouse movement on the world map
function handleWorldMapMouseMove(event) {

    if (currentScreen !== 'map') return

    // Prevents hover interactions while loading
    if (levelLoading) {
        canvas.style.cursor = 'wait'
        return
    }

    // Reuses the existing mouse coordinate function
    updateMenuMousePosition(event)

    // Checks whether an available planet is hovered
    const planetHovered = worldPlanets.some(planet =>
        isPlanetHovered(planet) &&
        isLevelUnlocked(planet.id) &&
        planet.ready
    )

    // Checks whether the Main Menu button is hovered
    const backHovered = isButtonClicked(
        worldMapBackButton,
        menuMouseX,
        menuMouseY
    )

    // ==================================================
    // RESET PROGRESS BUTTON HOVER
    // ==================================================

    const resetHovered = isButtonClicked(
        resetProgressButton,
        menuMouseX,
        menuMouseY
    )


    // Updates the mouse cursor
    canvas.style.cursor =
        planetHovered || backHovered
            ? 'pointer'
            : 'default'
}

// ==================================================
// WORLD MAP CLICK HANDLING AND LEVEL LOADING
// ==================================================

// Handles clicks on the world map
async function handleWorldMapClick(event) {

    // Prevents clicks outside the map or while loading
    if (currentScreen !== 'map' || levelLoading) return

    // Updates the mouse coordinates
    updateMenuMousePosition(event)

// ==================================================
// RETURN TO MAIN MENU
// ==================================================

    // Returns to the main menu
    if (
        isButtonClicked(
            worldMapBackButton,
            menuMouseX,
            menuMouseY
        )
    ) {
        currentScreen = 'menu'
        canvas.style.cursor = 'default'
        playMenuMusic()
        return
    }

    // ==================================================
    // RESET PROGRESS BUTTON CLICK
    // ==================================================

    if (
        isButtonClicked(
            resetProgressButton,
            menuMouseX,
            menuMouseY
        )
    ) {
        resetProgress()
        return
    }

    // Starts the menu music if autoplay was blocked
    playMenuMusic()

    // Finds the selected planet
    const selectedPlanet = worldPlanets.find(
        planet => isPlanetHovered(planet)
    )

    // Prevents selecting locked or unfinished levels
    if (
        !selectedPlanet ||
        !isLevelUnlocked(selectedPlanet.id) ||
        !selectedPlanet.ready
    ) {
        return
    }

    // Prevents additional clicks while loading the level
    levelLoading = true

    // Displays the loading cursor
    canvas.style.cursor = 'wait'

    // Stores the previous level in case loading fails
    const previousLevelId = currentLevelId

    // Stores the previous environment
    const previousAssets = {
        background: background,
        hills: hills,
        platform: platform
    }

    // ==================================================
    // SELECT CURRENT LEVEL
    // ==================================================

    // Stores the selected level
    currentLevelId = selectedPlanet.id

    try {

    // ==================================================
    // LOAD LEVEL ASSETS (LEVEL DESIGN)
    // ==================================================

        // Loads the selected planet's images
        const assets = await loadLevelAssets()

        // Applies the selected planet's environment
        background = assets.background
        hills = assets.hills
        platform = assets.platform

    // ==================================================
    // STOP MENU MUSIC AND RESET GAME
    // ==================================================

        // Stops the main menu music
        stopMenuMusic()

        // Resets the game states
        gameOver = false
        gameWon = false

        // Resets the movement keys
        keys.left.pressed = false
        keys.right.pressed = false

    // ==================================================
    // START SELECTED LEVEL
    // ==================================================

        // Initialises the selected level
        init()

        // Switches to gameplay
        currentScreen = 'playing'

        // Plays the selected planet's soundtrack
        playLevelMusic()

    // ==================================================
    // LEVEL LOADING ERROR HANDLING
    // ==================================================

    } catch (error) {

        // Restores the previous level selection
        currentLevelId = previousLevelId

        // Restores the previous environment
        background = previousAssets.background
        hills = previousAssets.hills
        platform = previousAssets.platform

        // Returns to the world map
        currentScreen = 'map'

        // Stops any level music and restores menu music
        stopLevelMusic()
        playMenuMusic()

        // Displays asset loading errors
        console.error('Failed to load level:', error)

    // ==================================================
    // FINISH LEVEL LOADING
    // ==================================================

    } finally {

        // Allows the player to select another level
        levelLoading = false

        // Restores the mouse cursor
        canvas.style.cursor = 'default'
    }
}

// ==================================================
// RESET LEVEL PROGRESSION
// ==================================================

function resetProgress() {

    // Asks the player to confirm the reset
    if (!confirm('Are you sure you want to reset all progress?')) {
        return
    }

    // Clears saved progression from the browser
    localStorage.removeItem('completedLevels')

    // Clears all completed levels
    completedLevels = []

    // Resets the selected level
    currentLevelId = 1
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