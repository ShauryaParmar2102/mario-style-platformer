
// Tracks whether the gameplay is paused
let gamePaused = false

// Stores the pause menu buttons
const resumeButton = {
    x: 362,
    y: 200,
    width: 300,
    height: 60
}

const restartButton = {
    x: 362,
    y: 280,
    width: 300,
    height: 60
}

const returnMapButton = {
    x: 362,
    y: 360,
    width: 300,
    height: 60
}

// Stores the pause button displayed during gameplay
const pauseButton = {
    x: 452,
    y: 15,
    width: 120,
    height: 40
}

// Pauses or resumes the game
function togglePause() {

    // Prevents pausing outside active gameplay
    if (
        currentScreen !== 'playing' ||
        gameOver ||
        gameWon
    ) return

    // Toggles the pause state
    gamePaused = !gamePaused

    // Clears movement inputs
    keys.left.pressed = false
    keys.right.pressed = false

    player.velocity.x = 0

    // Pauses or resumes the soundtrack
    if (levelMusic) {

        if (gamePaused) {
            levelMusic.pause()
        } else if (!musicMuted) {
            levelMusic.play().catch(console.error)
        }
    }

    canvas.style.cursor = 'default'
}

// Draws the pause button during gameplay
function drawGameplayPauseButton() {

    c.save()

    drawMenuButton(pauseButton, 'Pause')

    c.restore()
}

// Draws the pause menu over the frozen game
function drawPauseMenu() {

    c.save()

    // Darkens the gameplay background
    c.fillStyle = 'rgba(0, 0, 0, 0.75)'
    c.fillRect(0, 0, canvas.width, canvas.height)

    // Draws the menu panel
    c.fillStyle = '#101e32'
    c.strokeStyle = '#92ceff'
    c.lineWidth = 2

    c.beginPath()
    c.roundRect(312, 75, 400, 425, 20)
    c.fill()
    c.stroke()

    // Displays the pause menu heading
    c.fillStyle = '#92ceff'
    c.font = 'bold 38px Arial'
    c.textAlign = 'center'
    c.textBaseline = 'middle'

    c.fillText(
        'GAME PAUSED',
        canvas.width / 2,
        125
    )

    // Displays the current planet
    c.font = '20px Arial'

    c.fillText(
        getCurrentLevel().name,
        canvas.width / 2,
        165
    )

    // Draws the pause menu buttons
    drawMenuButton(resumeButton, 'Resume Game')
    drawMenuButton(restartButton, 'Restart Level')
    drawMenuButton(returnMapButton, 'Return to Map')

    // Displays the keyboard shortcut
    c.fillStyle = '#c5dce8'
    c.font = '16px Arial'
    c.textAlign = 'center'

    c.fillText(
        'Press ESC or P to resume',
        canvas.width / 2,
        465
    )

    c.restore()
}

// Handles clicks during gameplay and while paused
function handlePauseMenuClick(event) {

    if (
        currentScreen !== 'playing' ||
        gameOver ||
        gameWon
    ) return

    // Updates the mouse coordinates
    updateMenuMousePosition(event)

    // Handles the gameplay pause button
    if (!gamePaused) {

        if (isButtonClicked(
            pauseButton,
            menuMouseX,
            menuMouseY
        )) {
            togglePause()
        }

        return
    }

    // Resumes the current level
    if (isButtonClicked(
        resumeButton,
        menuMouseX,
        menuMouseY
    )) {
        togglePause()
        return
    }

    // Restarts the current level
    if (isButtonClicked(
        restartButton,
        menuMouseX,
        menuMouseY
    )) {

        gamePaused = false
        gameOver = false
        gameWon = false

        keys.left.pressed = false
        keys.right.pressed = false

        init()
        playLevelMusic()

        canvas.style.cursor = 'default'

        return
    }

    // Returns to the world map
    if (isButtonClicked(
        returnMapButton,
        menuMouseX,
        menuMouseY
    )) {

        // Resets the gameplay states
        gamePaused = false
        gameOver = false
        gameWon = false

        // Clears movement inputs
        keys.left.pressed = false
        keys.right.pressed = false

        // Stops the current planet's soundtrack
        stopLevelMusic()

        // Returns to the world map
        currentScreen = 'map'

        // Restarts the menu soundtrack
        playMenuMusic()

        canvas.style.cursor = 'default'
    }
}

// Handles mouse hover effects
function handlePauseMenuMouseMove(event) {

    updateMenuMousePosition(event)

    if (gameOver || gameWon) {
        canvas.style.cursor = 'default'
        return
    }

    const buttons = gamePaused
        ? [resumeButton, restartButton, returnMapButton]
        : [pauseButton]

    const hovered = buttons.some(button =>
        isButtonClicked(button, menuMouseX, menuMouseY)
    )

    canvas.style.cursor = hovered
        ? 'pointer'
        : 'default'
}
