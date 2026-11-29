const platform = new Image()
platform.src = './platform.png'

const hills = new Image()
hills.src = './hills.png'

const background = new Image()
background.src = './background.png'

// Loads the small platform image
const platformSmallTall = new Image()
platformSmallTall.src = './platformSmallTall.png'

// Loads the right-facing running sprite
const spriteRunRight = new Image()
spriteRunRight.src = './spriteRunRight.png'

// Loads the left-facing running sprite
const spriteRunLeft = new Image()
spriteRunLeft.src = './spriteRunLeft.png'

// Loads the right-facing standing sprite
const spriteStandRight = new Image()
spriteStandRight.src = './spriteStandRight.png'

// Loads the left-facing standing sprite
const spriteStandLeft = new Image()
spriteStandLeft.src = './spriteStandLeft.png'

const canvas = document.querySelector('canvas');
const c = canvas.getContext('2d')

canvas.width = 1024
canvas.height = 576

const gravity = 1.5

// Class that represents the player in the game
class Player {

    // Sets the player's initial properties when created
    constructor() {
        this.speed = 10
        this.position = {
            x: 100,
            y: 100
        }
        this.velocity = {
            x: 0,
            y: 0
        }

        this.width = 60
        this.height = 150

        // Sets the player's initial standing sprite
        this.image = spriteStandRight
        this.frames = 0

        // Stores the player's standing and running sprites
        this.sprites = {
            stand: {
                right: spriteStandRight,
                left: spriteStandLeft,
                cropWidth: 177,
                width: 66
            },
            run: {
                right: spriteRunRight,
                left: spriteRunLeft,
                cropWidth: 341,
                width: 127.845
            }
        }

        // Sets the player's current sprite to standing and facing right
        this.currentSprite = this.sprites.stand.right
        this.currentCropWidth = 177
    }

// Draws the player's current animation frame onto the canvas
draw() {
    c.drawImage(
        this.currentSprite,
        this.currentCropWidth * this.frames, // Horizontal position of the current frame in the sprite sheet
        0,                      // Vertical starting position in the sprite sheet
        this.currentCropWidth,     // Width of an individual sprite frame
        400,                    // Height of an individual sprite frame
        this.position.x,        // Player's horizontal position on the canvas
        this.position.y,        // Player's vertical position on the canvas
        this.width,             // Displayed width of the player
        this.height             // Displayed height of the player
    )
}

// Updates the player every animation frame
update() {

    // Advances to the next frame in the sprite animation
    this.frames++

    // Resets the animation to the first frame after reaching the last frame
    if (this.frames > 59 && (this.currentSprite === this.sprites.stand.right || this.currentSprite === this.sprites.stand.left)) this.frames = 0
    else if(this.frames > 29 && (this.currentSprite === this.sprites.run.right || this.currentSprite === this.sprites.run.left))
    this.frames = 0

    // Draws the player's current sprite frame
    this.draw()

    // Updates the player's horizontal position based on horizontal velocity
    this.position.x += this.velocity.x

    // Updates the player's vertical position based on vertical velocity
    this.position.y += this.velocity.y

    // Applies gravity continuously to pull the player downwards
    this.velocity.y += gravity
}

} // Closes the Player class

// Class that represents a platform in the game
class Platform {

     // Sets the platform's initial properties
    constructor({x, y, image, width, height}) {

         // Sets the platform's starting position
        this.position = {
            x: x,
            y: y
        }

        this.image = image
        // Allows platforms to have custom dimensions
        this.width = width ?? image.width
        this.height = height ?? image.height


    }

    // Draws the platform image at its current position on the canvas
    draw() {
        // Draws the platform using its specified dimensions
        c.drawImage(
            this.image,
            this.position.x,
            this.position.y,
            this.width,
            this.height
        )
    }
}

// Class that represents a platform in the game
class GenericObject {

     // Sets the platform's initial properties
    constructor({x: x, y: y, image}) {

         // Sets the platform's starting position
        this.position = {
            x: x,
            y: y
        }

        this.image = image
        // Sets the platform's dimensions
        this.width = image.width
        this.height = image.height


    }

    // Draws decorative objects such as the background and hills onto the canvas
    draw() {
        c.drawImage(this.image, this.position.x, this.position.y)
    }
}

const platformImage = platform

// Creates a new player object from the Player class
let player = new Player()

// Creates an array of platforms at different positions
let platforms = [
    new Platform({
        x: -1,
        y: 470,
        image: platform
    }),
    new Platform({
        x: platform.width - 3,
        y: 470,
        image: platform
    }),
        new Platform({
        x: platform.width * 2 + 150 - 3,
        y: 470,
        image: platform
    })
]

// Creates decorative background objects
let genericObjects = [
    new GenericObject({
        x: -1,
        y: -1,
        image: background
    }),
    new GenericObject({
        x: 0,
        y: -1,
        image: hills
    })
]

// Initialises and resets the game to its starting state
function init() {

// Creates a new player object from the Player class
player = new Player()

// Creates an array of ground and elevated platforms
platforms = [
    // First ground platform
    new Platform({
        x: -1,
        y: 470,
        image: platform
    }),

    // Second ground platform
    new Platform({
        x: platform.width - 3,
        y: 470,
        image: platform
    }),

    // Third ground platform with a death pit before it
    new Platform({
        x: platform.width * 2 + 100 - 3,
        y: 470,
        image: platform
    }),

// First elevated platform
new Platform({
    x: 600,
    y: 380,
    image: platform,
    width: 180,
    height: 35
}),

// Second elevated platform
new Platform({
    x: 900,
    y: 320,
    image: platform,
    width: 150,
    height: 35
}),

// Third elevated platform
new Platform({
    x: 1200,
    y: 380,
    image: platform,
    width: 180,
    height: 35
})
]

// Creates decorative background objects
genericObjects = [
    new GenericObject({
        x: -1,
        y: -1,
        image: background
    }),
    new GenericObject({
        x: 0,
        y: -1,
        image: hills
    })
]

    // Resets the scrolling distance when restarting
    scrollOffSet = 0
}

// Tracks which movement keys are pressed
const keys = {
    right: {
        pressed: false
    },
    left: {
        pressed: false
    },
}

// Tracks how far the game world has scrolled horizontally
let scrollOffSet = 0

// Tracks whether the player has won
let gameWon = false

// Tracks when the player has died
let gameOver = false

// Creates the game's animation loop
function animate() {
    requestAnimationFrame(animate)
    c.fillStyle = 'white'
    // Clears the canvas before drawing the next frame
    c.fillRect(0, 0, canvas.width, canvas.height)

// Draws the background across the entire canvas
c.drawImage(background, 0, 0, canvas.width, canvas.height)

// Draws the hills separately for parallax scrolling
genericObjects.forEach(genericObject => {
    if (genericObject.image !== background) {
        genericObject.draw()
    }
})

    platforms.forEach(platform => {
        // Draws the platform onto the canvas
        platform.draw()
    })

    // Selects the correct animation based on the movement keys
if (keys.right.pressed) {
    player.currentSprite = player.sprites.run.right
    player.currentCropWidth = player.sprites.run.cropWidth
    player.width = player.sprites.run.width
} else if (keys.left.pressed) {
    player.currentSprite = player.sprites.run.left
    player.currentCropWidth = player.sprites.run.cropWidth
    player.width = player.sprites.run.width
} else {
    // Returns to standing while maintaining the player's direction
    player.currentSprite =
        player.currentSprite === player.sprites.run.left ||
        player.currentSprite === player.sprites.stand.left
            ? player.sprites.stand.left
            : player.sprites.stand.right

    player.currentCropWidth = player.sprites.stand.cropWidth
    player.width = player.sprites.stand.width
}

        // Updates the player's position and appearance
    player.update()


// Controls the player's horizontal movement
if (keys.right.pressed && player.position.x < 400) {

    // Moves the player right until they reach x: 400
    player.velocity.x = player.speed

// Allows the player to move left beyond the starting platform
} else if (
    keys.left.pressed &&
    (player.position.x > 100 || scrollOffSet === 0)
) {
    player.velocity.x = -player.speed

} else {

    // Stops the player's horizontal movement
    player.velocity.x = 0

    // Scrolls the game world when the right movement key is pressed
    if (keys.right.pressed) {

        // Increases the total scrolling distance
        scrollOffSet += player.speed

        // Moves all platforms left to simulate moving forward
        platforms.forEach(platform => {
            platform.position.x -= player.speed
        })

        // Moves the background and hills slower than the platforms
        // Creates a parallax scrolling effect
        genericObjects.forEach(genericObject => {
            genericObject.position.x -= player.speed * 0.66
        })

    // Checks if the player can scroll backwards without passing the starting point
    } else if (keys.left.pressed && scrollOffSet > 0) {

        // Decreases the total scrolling distance
        scrollOffSet -= player.speed

        // Moves all platforms right to simulate moving backwards
        platforms.forEach(platform => {
            platform.position.x += player.speed
        })

        // Moves the background and hills right at a slower speed
        genericObjects.forEach(genericObject => {
            genericObject.position.x += player.speed * 0.66
        })
    }
}

// Finds the last ground platform
const groundPlatforms = platforms.filter(platform => {
    return platform.position.y === 470
})

const lastPlatform = groundPlatforms[groundPlatforms.length - 1]

// Generates new ground and elevated platforms
if (lastPlatform.position.x + lastPlatform.width < canvas.width) {

    // Calculates the next ground platform's position
    const nextX = lastPlatform.position.x + lastPlatform.width + 100

    // Generates a new ground platform
    platforms.push(
        new Platform({
            x: nextX,
            y: 470,
            image: platform
        })
    )

    // Generates a smaller elevated platform
    platforms.push(
        new Platform({
            x: nextX + 100,
            y: 380,
            image: platform,
            width: 180,
            height: 35
        })
    )

    // Generates a higher elevated platform
    platforms.push(
        new Platform({
            x: nextX + 350,
            y: 320,
            image: platform,
            width: 150,
            height: 35
        })
    )
}


// Checks for collisions with every platform
platforms.forEach(platform => {
    if (
        player.position.y + player.height <= platform.position.y &&
        player.position.y + player.height + player.velocity.y >= platform.position.y &&
        player.position.x + player.width >= platform.position.x &&
        player.position.x <= platform.position.x + platform.width &&
        player.velocity.y >= 0
    ) {
        // Stops the player from falling
        player.velocity.y = 0

                // Positions the player on top of the platform
        player.position.y = platform.position.y - player.height
    }
})

// Calculates the finish flag's position as the world scrolls
const finishLineX = 15000 - scrollOffSet

// Draws the flagpole
c.fillStyle = 'white'
c.fillRect(finishLineX, 270, 8, 200)

// Draws the checkered flag using rows and columns
for (let row = 0; row < 4; row++) {
    for (let col = 0; col < 6; col++) {

        // Alternates between black and white squares
        c.fillStyle = (row + col) % 2 === 0 ? 'white' : 'black'

        // Draws each square of the flag
        c.fillRect(
            finishLineX + 8 + col * 10,
            270 + row * 10,
            10,
            10
        )
    }
}

// Displays the finish label above the flag
c.fillStyle = 'white'
c.font = 'bold 24px Arial'
c.textAlign = 'center'
c.fillText('FINISH', finishLineX + 30, 250)

// Immediately restarts the game when the player touches the flag
if (player.position.x + player.width >= finishLineX && !gameOver && !gameWon) {
    gameWon = true

    // Resets the game immediately
    init()

    // Removes the victory message after 2 seconds
    setTimeout(() => {
        gameWon = false
    }, 2000)
}

// Displays the victory message on the canvas
if (gameWon) {
    c.fillStyle = 'gold'
    c.font = 'bold 50px Arial'
    c.textAlign = 'center'
    c.fillText('You win!', canvas.width / 2, canvas.height / 2)
}

// Displays the victory message
if (gameWon) {
    c.fillStyle = 'gold'
    c.font = 'bold 50px Arial'
    c.textAlign = 'center'
    c.fillText('You win!', canvas.width / 2, canvas.height / 2)
}

// Checks if the player has fallen into a death pit
if (player.position.y > canvas.height && !gameOver && !gameWon) {
    gameOver = true

    // Restarts the game after 2 seconds
    setTimeout(() => {
        init()
        gameOver = false
    }, 2000)
}

// Displays the game over message on the canvas
if (gameOver) {
    c.fillStyle = 'red'
    c.font = 'bold 50px Arial'
    c.textAlign = 'center'
    c.fillText('You lose!', canvas.width / 2, canvas.height / 2)
}

} // Closes the animate function


// Waits for all game assets to finish loading
Promise.all([
    platform.decode(),
    hills.decode(),
    background.decode(),
    platformSmallTall.decode(),
    spriteRunRight.decode(),
    spriteRunLeft.decode(),
    spriteStandRight.decode(),
    spriteStandLeft.decode()
]).then(() => {

    // Creates the level and player
    init()

    // Starts the animation loop
    animate()
})

window.addEventListener('keydown', ({ code }) => {

    //console.log(keyCode)

switch (code) {
    case 'KeyA':
    console.log('left')
    keys.left.pressed = true

    // Only switches sprites when starting to run left
    if (player.currentSprite !== player.sprites.run.left) {

        // Resets the animation to the first frame
        player.frames = 0

        // Switches to the left-facing running sprite
        player.currentSprite = player.sprites.run.left

        // Sets the running sprite's crop width
        player.currentCropWidth = player.sprites.run.cropWidth

        // Sets the player's displayed running width
        player.width = player.sprites.run.width
    }

    break

    case 'KeyS':
        console.log('down')
        break

    case 'KeyD':
        console.log('right')
        keys.right.pressed = true
        player.currentSprite = player.sprites.run.right
        player.currentCropWidth = player.sprites.run.cropWidth
        player.width = player.sprites.run.width

        break

    case 'KeyW':
    console.log('up')
    // Makes the player jump higher
    player.velocity.y = -20
    break
    }
})

// Handles keyboard releases
window.addEventListener('keyup', ({ code }) => {
    //console.log(keyCode)

switch (code) {
    case 'KeyA':
        console.log('left')
        keys.left.pressed = false // Stops the player from moving left
        player.currentSprite = player.sprites.stand.left // Switches the player to the left-facing standing sprite
        player.currentCropWidth = player.sprites.stand.cropWidth // Sets the crop width to the standing sprite's frame width
        player.width = player.sprites.stand.width // Sets the player's displayed width to the standing width
        break

    case 'KeyS':
        console.log('down') // Detects when S is released
        break

    case 'KeyD':
        console.log('right')
        keys.right.pressed = false // Stops the player from moving right
        player.currentSprite = player.sprites.stand.right
        player.currentCropWidth = player.sprites.stand.cropWidth
        player.width = player.sprites.stand.width
            break

    case 'KeyW':
        // Prevents another jump when W is released
        break
    }
})