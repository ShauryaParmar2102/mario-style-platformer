
// Tracks the current game screen
let currentScreen = 'menu'

// Tracks whether the instructions are open
let instructionsOpen = false

// Tracks the menu animation
let menuFrame = 0

// Stores the mouse position
let menuMouseX = -1
let menuMouseY = -1

// Tracks whether the music is muted
let musicMuted = false

// Loads the main menu music
const menuMusic = new Audio('./sounds/menuMusic.mp3')

// Configures the menu music
menuMusic.loop = true
menuMusic.volume = 0.3

// Stores the menu button positions
const menuButtons = {
    play: {
        x: 70, y: 314, width: 360, height: 62
    },
    instructions: {
        x: 70, y: 392, width: 360, height: 62
    },
    back: {
        x: 362, y: 450, width: 300, height: 60
    },
    music: {
        x: 850, y: 20, width: 150, height: 45
    }
}

// Generates animated background stars
const menuStars = Array.from({ length: 120 }, () => ({
    x: Math.random() * 1024,
    y: Math.random() * 576,
    size: Math.random() * 2 + 0.5,
    speed: Math.random() * 0.4 + 0.1,
    phase: Math.random() * Math.PI * 2
}))

// Starts the main menu music
function playMenuMusic() {

    // Allows music on the main menu and world map
    if (
        musicMuted ||
        (currentScreen !== 'menu' && currentScreen !== 'map')
    ) return

    menuMusic.play().catch(() => {
        // Waits for user interaction if autoplay is blocked
    })
}

// Stops the main menu music
function stopMenuMusic() {
    menuMusic.pause()
    menuMusic.currentTime = 0
}

// Checks whether a position is inside a button
function isButtonClicked(button, mouseX, mouseY) {

    return (
        mouseX >= button.x &&
        mouseX <= button.x + button.width &&
        mouseY >= button.y &&
        mouseY <= button.y + button.height
    )
}

// Draws the animated space background
function drawMenuBackground() {

    // Creates a gradient across the background
    const gradient = c.createLinearGradient(
        0, 0, canvas.width, canvas.height
    )

    gradient.addColorStop(0, '#050b1a')
    gradient.addColorStop(0.5, '#10263d')
    gradient.addColorStop(1, '#174c60')

    c.fillStyle = gradient
    c.fillRect(0, 0, canvas.width, canvas.height)

    // Animates and draws every star
    menuStars.forEach(star => {

        // Moves the star slowly downwards
        star.y += star.speed

        // Returns the star to the top of the screen
        if (star.y > canvas.height) {
            star.y = 0
        }

        // Creates a twinkling effect
        const brightness =
            0.6 + Math.sin(menuFrame * 0.03 + star.phase) * 0.4

        c.globalAlpha = brightness
        c.fillStyle = 'white'

        c.beginPath()
        c.arc(star.x, star.y, star.size, 0, Math.PI * 2)
        c.fill()
    })

    // Restores normal opacity
    c.globalAlpha = 1
}

// Draws the animated planet
function drawMenuPlanet() {

    // Creates a floating movement
    const planetY = 205 + Math.sin(menuFrame * 0.02) * 12

    c.save()

    // Moves the drawing origin to the planet
    c.translate(790, planetY)

    // Creates the planet's gradient
    const gradient = c.createRadialGradient(
        -35, -35, 10,
        0, 0, 115
    )

    gradient.addColorStop(0, '#92f5e9')
    gradient.addColorStop(0.5, '#398eaa')
    gradient.addColorStop(1, '#143c60')

    // Draws the glowing planet
    c.shadowColor = '#55cfff'
    c.shadowBlur = 35
    c.fillStyle = gradient

    c.beginPath()
    c.arc(0, 0, 110, 0, Math.PI * 2)
    c.fill()

    c.shadowBlur = 0

    // Draws the planet's rings
    c.rotate(-0.4)
    c.strokeStyle = 'rgba(157, 224, 255, 0.7)'
    c.lineWidth = 9

    c.beginPath()
    c.ellipse(0, 0, 165, 35, 0, 0, Math.PI * 2)
    c.stroke()

    c.restore()
}

// Draws the animated astronaut
function drawMenuAstronaut() {

    // Selects a frame from the existing standing sprite
    const frame = Math.floor(menuFrame / 2) % 60

    // Creates a gentle floating animation
    const floatingY =
        325 + Math.sin(menuFrame * 0.04) * 10

    c.save()

    // Adds a glow around the astronaut
    c.shadowColor = '#69cfff'
    c.shadowBlur = 18

    // Draws the astronaut using the existing sprite sheet
    c.drawImage(
        spriteStandRight,
        frame * 177,
        0,
        177,
        400,
        735,
        floatingY,
        88,
        200
    )

    c.restore()
}

// Draws a styled interactive menu button
function drawMenuButton(button, label) {

    c.save()

    // Checks whether the mouse is hovering over the button
    const hovered = isButtonClicked(
        button,
        menuMouseX,
        menuMouseY
    )

    // Creates the button background gradient
    const gradient = c.createLinearGradient(
        button.x,
        button.y,
        button.x + button.width,
        button.y
    )

    gradient.addColorStop(
        0,
        hovered ? '#438fff' : '#2359a8'
    )

    gradient.addColorStop(
        1,
        hovered ? '#62c9ed' : '#367da8'
    )

    // Adds a glowing effect
    c.shadowColor = '#429dff'
    c.shadowBlur = hovered ? 25 : 8

    // Draws the rounded button background
    c.fillStyle = gradient
    c.beginPath()

    c.roundRect(
        button.x,
        button.y,
        button.width,
        button.height,
        12
    )

    c.fill()

    // Draws the button border
    c.shadowBlur = 0
    c.strokeStyle = hovered ? 'white' : '#92ceff'
    c.lineWidth = 2
    c.stroke()

    // Displays the button label
    c.fillStyle = 'white'
    c.font = button === menuButtons.music
        ? 'bold 16px Arial'
        : 'bold 24px Arial'

    c.textAlign = 'center'
    c.textBaseline = 'middle'

    c.fillText(
        label,
        button.x + button.width / 2,
        button.y + button.height / 2
    )

    c.restore()
}

// Draws the main menu
function drawMainMenu() {

    // Advances the animation counter
    menuFrame++

    c.save()

    // Draws the animated space background
    drawMenuBackground()

    // Displays the instructions when opened
    if (instructionsOpen) {
        drawInstructions()
        c.restore()
        return
    }

    // Draws the floating planet and astronaut
    drawMenuPlanet()
    drawMenuAstronaut()

    // Displays the introductory text
    c.textAlign = 'left'
    c.textBaseline = 'alphabetic'
    c.fillStyle = '#79e4de'
    c.font = 'bold 20px Arial'

    c.fillText('A SPACE ADVENTURE', 70, 85)

    // Displays the first part of the title
    c.fillStyle = 'white'
    c.font = 'bold 58px Arial'

    c.fillText('JAVASCRIPT', 70, 150)

    // Displays the second part with a glowing effect
    c.shadowColor = '#429dff'
    c.shadowBlur = 18
    c.fillStyle = '#92ceff'
    c.font = 'bold 65px Arial'

    c.fillText('PLATFORMER', 70, 220)

    c.shadowBlur = 0

    // Displays the game description
    c.fillStyle = '#c5dce8'
    c.font = '22px Arial'

    c.fillText('Explore mysterious planets.', 70, 260)
    c.fillText('Collect coins and defeat enemies.', 70, 290)

    // Draws the menu buttons
    drawMenuButton(menuButtons.play, 'Play Game')
    drawMenuButton(menuButtons.instructions, 'Instructions')

    // Draws the music toggle button
    drawMenuButton(
        menuButtons.music,
        musicMuted ? 'Music: OFF' : 'Music: ON'
    )

    // Draws the footer background
    c.fillStyle = 'rgba(0, 0, 0, 0.4)'
    c.fillRect(0, 540, canvas.width, 36)

    // Displays the developer's name
    c.fillStyle = '#a8c8dc'
    c.font = '16px Arial'
    c.textAlign = 'left'

    c.fillText('Developed by Shaurya Parmar', 20, 563)

    // Displays the game version
    c.textAlign = 'right'
    c.fillText('Version 2.0', canvas.width - 20, 563)

    c.restore()
}

// Draws the instructions screen
function drawInstructions() {

    c.save()

    // Draws the instructions panel
    c.fillStyle = 'rgba(10, 25, 45, 0.85)'
    c.beginPath()
    c.roundRect(160, 40, 704, 490, 20)
    c.fill()

    // Draws the panel border
    c.strokeStyle = '#69bfff'
    c.lineWidth = 2
    c.stroke()

    // Displays the instructions heading
    c.fillStyle = '#92ceff'
    c.font = 'bold 45px Arial'
    c.textAlign = 'center'

    c.fillText('HOW TO PLAY', canvas.width / 2, 110)

    // Stores the gameplay instructions
    const instructions = [
        'A - Move Left',
        'D - Move Right',
        'W - Jump',
        'Collect coins to increase your score',
        'Jump on enemies to defeat them',
        'Avoid death pits and reach the finish flag'
    ]

    // Displays each instruction
    c.fillStyle = 'white'
    c.font = '23px Arial'

    instructions.forEach((instruction, index) => {
        c.fillText(
            instruction,
            canvas.width / 2,
            165 + index * 45
        )
    })

    // Draws the return button
    drawMenuButton(menuButtons.back, 'Back')

    c.restore()
}

// Converts mouse coordinates into canvas coordinates
function updateMenuMousePosition(event) {

    const rect = canvas.getBoundingClientRect()

    menuMouseX =
        (event.clientX - rect.left) *
        (canvas.width / rect.width)

    menuMouseY =
        (event.clientY - rect.top) *
        (canvas.height / rect.height)
}

// Handles mouse movement and button hover effects
function handleMainMenuMouseMove(event) {

    if (currentScreen !== 'menu') {
        canvas.style.cursor = 'default'
        return
    }

    updateMenuMousePosition(event)

    // Determines which buttons are currently visible
    const visibleButtons = instructionsOpen
        ? [menuButtons.back]
        : [
            menuButtons.play,
            menuButtons.instructions,
            menuButtons.music
        ]

    // Checks whether the mouse is hovering over a button
    const hovered = visibleButtons.some(button =>
        isButtonClicked(button, menuMouseX, menuMouseY)
    )

    // Updates the mouse cursor
    canvas.style.cursor = hovered ? 'pointer' : 'default'
}

// Handles main menu button clicks
function handleMainMenuClick(event) {

    // Ignores clicks outside the main menu
    if (currentScreen !== 'menu') return

    updateMenuMousePosition(event)

    // Handles the music toggle
    if (
        !instructionsOpen &&
        isButtonClicked(
            menuButtons.music,
            menuMouseX,
            menuMouseY
        )
    ) {
        musicMuted = !musicMuted

        if (musicMuted) {
            menuMusic.pause()
        } else {
            playMenuMusic()
        }

        return
    }

    // Starts music after user interaction
    playMenuMusic()

    // Handles the instructions screen
    if (instructionsOpen) {

        if (
            isButtonClicked(
                menuButtons.back,
                menuMouseX,
                menuMouseY
            )
        ) {
            instructionsOpen = false
        }

        return
    }

    // Starts the game
    if (
        isButtonClicked(
            menuButtons.play,
            menuMouseX,
            menuMouseY
        )
    ) {
        // Opens the world map
        currentScreen = 'map'

        // Resets the mouse cursor
        canvas.style.cursor = 'default'
    }

    // Opens the instructions screen
    else if (
        isButtonClicked(
            menuButtons.instructions,
            menuMouseX,
            menuMouseY
        )
    ) {
        instructionsOpen = true
    }
}
