// ==================================================
// CREDITS MUSIC CONFIGURATION
// ==================================================

// Loads the credits soundtrack
const creditsMusic = new Audio('./sounds/creditsMusic.mp3')

// Configures the soundtrack
creditsMusic.loop = true
creditsMusic.volume = 0.3

// ==================================================
// CREDITS MUSIC MANAGEMENT
// ==================================================

// Plays the credits music
function playCreditsMusic() {

    // Prevents playback if music is muted
    if (musicMuted) return

    creditsMusic.play().catch(error => {
        console.error('Credits music error:', error)
    })
}

// Stops and resets the credits music
function stopCreditsMusic() {

    creditsMusic.pause()
    creditsMusic.currentTime = 0
}

// ==================================================
// CREDITS SCREEN CONFIGURATION
// ==================================================

let creditsStartTime = 0

const creditsBackButton = {
    x: 352,
    y: 490,
    width: 320,
    height: 55
}

// ==================================================
// START CREDITS SCENE
// ==================================================

function startCredits() {

    // Stops the previous soundtracks
    stopMenuMusic()
    stopLevelMusic()

    // Records when the credits begin
    creditsStartTime = performance.now()

    // Switches to the credits screen
    currentScreen = 'credits'

    canvas.style.cursor = 'default'

    // Plays the credits soundtrack
    playCreditsMusic()
}

// ==================================================
// DRAW CREDITS SCENE
// ==================================================

function drawCredits() {

    c.save()

    // Reuses the animated space background
    drawMenuBackground()

    c.textAlign = 'center'
    c.textBaseline = 'alphabetic'

    // Displays the game title
    c.fillStyle = '#92ceff'
    c.font = 'bold 48px Arial'

    c.fillText('PLANET QUEST', canvas.width / 2, 65)

    // Displays the game completion message
    c.fillStyle = '#86efac'
    c.font = 'bold 24px Arial'

    c.fillText(
        'ALL PLANETS COMPLETED',
        canvas.width / 2,
        105
    )

    // ==================================================
    // SCROLLING CREDITS
    // ==================================================

    const elapsed = performance.now() - creditsStartTime

    const offset = Math.max(0, 350 - elapsed * 0.045)

    const centreX = canvas.width / 2

    c.save()

    // Prevents the scrolling text from overlapping the UI
    c.beginPath()
    c.rect(0, 125, canvas.width, 345)
    c.clip()

    c.fillStyle = '#92ceff'
    c.font = 'bold 22px Arial'

    c.fillText('DEVELOPED BY', centreX, 160 + offset)

    c.fillStyle = 'white'
    c.font = 'bold 34px Arial'

    c.fillText('Shaurya Parmar', centreX, 200 + offset)

    c.fillStyle = '#92ceff'
    c.font = 'bold 22px Arial'

    c.fillText('BUILT WITH', centreX, 250 + offset)

    c.fillStyle = 'white'
    c.font = '24px Arial'

    c.fillText(
        'JavaScript, HTML5 Canvas and CSS',
        centreX,
        285 + offset
    )

    c.fillStyle = '#92ceff'
    c.font = 'bold 22px Arial'

    c.fillText('SPECIAL THANKS', centreX, 330 + offset)

    c.fillStyle = 'white'
    c.font = '20px Arial'

    c.fillText(
        'Tutorial creators, asset creators and playtesters',
        centreX,
        360 + offset
    )

    c.font = 'bold 30px Arial'

    c.fillText(
        'Thank you for playing!',
        centreX,
        410 + offset
    )

    c.fillStyle = '#92ceff'
    c.font = 'bold 22px Arial'

    c.fillText('THE END', centreX, 450 + offset)

    c.restore()

    // Draws the return to main menu button
    drawMenuButton(
        creditsBackButton,
        'Return to Main Menu'
    )

    c.restore()
}

// ==================================================
// CREDITS MOUSE CLICK
// ==================================================

function handleCreditsClick(event) {

    if (currentScreen !== 'credits') return

    updateMenuMousePosition(event)

    if (
        isButtonClicked(
            creditsBackButton,
            menuMouseX,
            menuMouseY
        )
    ) {
        stopCreditsMusic()

        currentScreen = 'menu'

        canvas.style.cursor = 'default'

        playMenuMusic()

        return
    }

    // Allows music playback after user interaction
    if (creditsMusic.paused && !musicMuted) {
        playCreditsMusic()
    }
}

// ==================================================
// CREDITS BUTTON HOVER
// ==================================================

function handleCreditsMouseMove(event) {

    if (currentScreen !== 'credits') return

    updateMenuMousePosition(event)

    const hovered = isButtonClicked(
        creditsBackButton,
        menuMouseX,
        menuMouseY
    )

    canvas.style.cursor = hovered
        ? 'pointer'
        : 'default'
}