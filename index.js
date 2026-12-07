// ==================================================
// GOOMBA ENEMY SPRITES
// ==================================================

// Loads the Goomba walking sprites
const goombaWalk1 = new Image()
goombaWalk1.src = './enemies/goombaWalk1.png'

const goombaWalk2 = new Image()
goombaWalk2.src = './enemies/goombaWalk2.png'

// Loads the squashed Goomba sprite
const goombaSquashed = new Image()
goombaSquashed.src = './enemies/goombaSquashed.png'

// ==================================================
// KOOPA ENEMY SPRITES
// ==================================================

// Loads the Koopa walking sprites
const koopaWalk1 = new Image()
koopaWalk1.src = './enemies/koopaWalk1.png'

const koopaWalk2 = new Image()
koopaWalk2.src = './enemies/koopaWalk2.png'

// Loads the Koopa shell sprite
const koopaShell = new Image()
koopaShell.src = './enemies/koopaShell.png'

// ==================================================
// DEFAULT LEVEL ASSETS (LEVEL DESIGN)
// ==================================================

// Loads the default Alien Planet platform
let platform = new Image()
platform.src = './platform.png'

// Loads the default Alien Planet hills
let hills = new Image()
hills.src = './hills.png'

// Loads the default Alien Planet background
let background = new Image()
background.src = './background.png'

// ==================================================
// GAME SOUND EFFECTS
// ==================================================

// Loads the coin collection sound effect
const coinSound = new Audio('./sounds/coin.wav')

// Loads the player's jumping sound effect
const jumpSound = new Audio('./sounds/jump.wav')

// Loads the enemy stomp sound effect
const stompSound = new Audio('./sounds/stomp.wav')

// Loads the player's defeat sound effect
const defeatSound = new Audio('./sounds/defeat.wav')

// Loads the death pit sound effect
const fallSound = new Audio('./sounds/fall.wav')

// Loads the level completion sound effect
const victorySound = new Audio('./sounds/victory.wav')

// ==================================================
// SOUND EFFECT PLAYBACK
// ==================================================

// Plays the specified sound effect
function playSound(sound) {

    // Resets the sound to the beginning
    sound.currentTime = 0

    // Sets the sound volume to 50 percent
    sound.volume = 0.5

    // Plays the sound and handles playback errors
    sound.play().catch(error => {
        console.log('Audio playback failed:', error)
    })
}

// ==================================================
// SMALL PLATFORM IMAGE
// ==================================================

// Loads the small platform image
const platformSmallTall = new Image()
platformSmallTall.src = './platformSmallTall.png'

// ==================================================
// PLAYER STANDING AND RUNNING SPRITES
// ==================================================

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

// ==================================================
// PLAYER DEFEAT ANIMATION SPRITES
// ==================================================

// Stores the player's defeat animation sprites
const loseSprites = []

// Loads all eight defeat animation frames
for (let i = 1; i <= 8; i++) {
    const image = new Image()
    image.src = `./lose_sprites/spriteLose${i}.png`
    loseSprites.push(image)
}

// ==================================================
// PLAYER VICTORY ANIMATION SPRITES
// ==================================================

// Stores the player's victory animation sprites
const victorySprites = []

// Loads all eight victory animation frames
for (let i = 1; i <= 8; i++) {

    // Creates a new image object
    const image = new Image()

    // Sets the image path for the current victory frame
    image.src = `./victory_sprites/spriteVictory${i}.png`

    // Adds the image to the victory sprites array
    victorySprites.push(image)
}

// ==================================================
// CANVAS SETUP
// ==================================================

const canvas = document.querySelector('canvas');
const c = canvas.getContext('2d')

canvas.width = 1024
canvas.height = 576

// ==================================================
// GRAVITY AND PHYSICS SETTINGS
// ==================================================

const gravity = 1.5

// ==================================================
// PLAYER CLASS
// ==================================================

// Uses object-oriented programming to manage the player's
// properties, movement, physics and sprite animations
class Player {

    // ==================================================
    // PLAYER PROPERTIES AND INITIAL STATE
    // ==================================================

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

        // Tracks whether the player is standing on a platform
        this.isGrounded = false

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

        // Tracks whether the player is performing the defeat animation
        this.isDefeated = false

        // Tracks the current defeat animation frame
        this.loseFrame = 0

        // Controls the speed of the defeat animation
        this.loseFrameCounter = 0

        // Tracks the current victory animation frame
        this.victoryFrame = 0

        // Controls the speed of the victory animation
        this.victoryFrameCounter = 0
    }

// ==================================================
// DRAW PLAYER SPRITE
// ==================================================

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

// ==================================================
// PLAYER DEFEAT ANIMATION
// ==================================================

// Plays the player's loose animation
playLoseAnimation() {

    // Advances the animation counter
    this.loseFrameCounter++

    // Changes the sprite every 10 animation frames
    if (this.loseFrameCounter >= 10) {
        this.loseFrameCounter = 0

        // Advances to the next sprite until the final frame
        if (this.loseFrame < loseSprites.length - 1) {
            this.loseFrame++
        }
    }

    // Draws the current defeat sprite
    c.drawImage(
        loseSprites[this.loseFrame],
        this.position.x - 40,
        this.position.y - 30,
        180,
        180
    )
}

// ==================================================
// PLAYER VICTORY ANIMATION
// ==================================================

// Plays the player's victory animation
playVictoryAnimation() {

    // Advances the victory animation counter
    this.victoryFrameCounter++

    // Changes the sprite every 10 animation frames
    if (this.victoryFrameCounter >= 10) {

        // Resets the animation counter
        this.victoryFrameCounter = 0

        // Advances to the next sprite until the final frame
        if (this.victoryFrame < victorySprites.length - 1) {
            this.victoryFrame++
        }
    }

    // Draws the current victory sprite onto the canvas
    c.drawImage(
        victorySprites[this.victoryFrame],
        this.position.x + this.width / 2 - 90,
        this.position.y + this.height - 180,
        180,
        180
    )
}

// ==================================================
// PLAYER UPDATE AND MOVEMENT PHYSICS
// ==================================================

// Updates the player every animation frame
update() {

    // Plays the defeat animation instead of normal movement
if (this.isDefeated) {
    this.playLoseAnimation()
    return
}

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

// ==================================================
// PLATFORM CLASS
// ==================================================

// Uses object-oriented programming to create reusable
// platform objects with positions, dimensions and images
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

// ==================================================
// ENEMY CLASS
// ==================================================

// Uses object-oriented programming to create reusable
// enemy objects with movement, animations and defeat behaviour
class Enemy {

    // ==================================================
    // ENEMY PROPERTIES AND INITIAL STATE
    // ==================================================

    constructor({ platform, type }) {

        // Stores the platform that the enemy walks on
        this.platform = platform

        // Determines whether the enemy is a Goomba or Koopa
        this.type = type

        // ==================================================
        // ENEMY DIMENSIONS
        // ==================================================

        // Sets the Goomba's dimensions
        if (type === 'goomba') {
            this.width = 90
            this.height = 80
        }

        // Sets the Koopa's dimensions
        else if (type === 'koopa') {
            this.width = 90
            this.height = 120
        }

        // Sets the enemy's starting position
        this.position = {
            x: platform.position.x + 100,
            y: platform.position.y - this.height
        }

        // Sets enemy speed based on the selected level
        this.speed = getCurrentLevel().enemySpeed

        // Determines the enemy's walking direction
        this.direction = -1

        // Tracks the current animation frame
        this.frames = 0

        // Tracks whether the enemy has been defeated
        this.defeated = false

        // Tracks how long a defeated enemy remains visible
        this.defeatTimer = 0

        // Stores the enemy's walking sprites
        this.sprites = type === 'goomba'
            ? [goombaWalk1, goombaWalk2]
            : [koopaWalk1, koopaWalk2]

        // Sets the initial enemy sprite
        this.currentSprite = this.sprites[0]
    }

// ==================================================
// DRAW ENEMY SPRITE
// ==================================================

// Draws the enemy facing its current movement direction
draw() {

    // Saves the current canvas settings
    c.save()

    // Moves the drawing origin to the enemy's position
    c.translate(
        this.position.x + this.width / 2,
        this.position.y
    )

    // Flips the sprite horizontally when moving left
    if (this.direction === -1) {
        c.scale(-1, 1)
    }

    // Draws the enemy in the correct direction
    c.drawImage(
        this.currentSprite,
        -this.width / 2,
        0,
        this.width,
        this.height
    )

    // Restores the original canvas settings
    c.restore()
}

    // ==================================================
    // ENEMY MOVEMENT AND ANIMATION
    // ==================================================

    // Updates the enemy's movement and animation
    update() {

        // Stops defeated enemies from moving
        if (this.defeated) {
            this.defeatTimer++
            this.draw()
            return
        }

        // Moves the enemy horizontally
        this.position.x += this.speed * this.direction

        // Checks whether the enemy reached the left edge
        if (this.position.x <= this.platform.position.x) {
            this.position.x = this.platform.position.x
            this.direction = 1
        }

        // Checks whether the enemy reached the right edge
        if (
            this.position.x + this.width >=
            this.platform.position.x + this.platform.width
        ) {
            this.position.x =
                this.platform.position.x +
                this.platform.width - this.width

            this.direction = -1
        }

        // Advances the enemy's animation counter
        this.frames++

        // Alternates between the two walking sprites
        this.currentSprite =
            this.sprites[Math.floor(this.frames / 10) % 2]

        // Draws the updated enemy
        this.draw()
    }

    // ==================================================
    // ENEMY STOMP AND DEFEAT
    // ==================================================

    // Defeats the enemy when the player jumps on it
    stomp() {

        // Marks the enemy as defeated
        this.defeated = true

        if (this.type === 'goomba') {

            // Switches to the squashed Goomba sprite
            this.currentSprite = goombaSquashed
            this.height = 13

        } else {

            // Switches the Koopa into its shell
            this.currentSprite = koopaShell
            this.height = 25
        }

        // Keeps the defeated enemy on top of its platform
        this.position.y =
            this.platform.position.y - this.height
    }
}

// ==================================================
// COIN CLASS
// ==================================================

// Uses object-oriented programming to create collectible coins
class Coin {

    constructor({ platform, offsetX }) {

        // Stores the platform associated with the coin
        this.platform = platform

        // Stores the coin's horizontal offset from its platform
        this.offsetX = offsetX

        // Sets the coin's dimensions
        this.width = 30
        this.height = 40

        // Tracks whether the coin has been collected
        this.collected = false
    }

    // ==================================================
    // COIN POSITION
    // ==================================================

    // Calculates the coin's position relative to its platform
    get position() {
        return {
            x: this.platform.position.x + this.offsetX,
            y: this.platform.position.y - 70
        }
    }

    // ==================================================
    // DRAW COLLECTIBLE COINS
    // ==================================================

    // Draws the coin onto the canvas
    draw() {

        // Prevents collected coins from being drawn
        if (this.collected) return

        c.save()

        // Draws the gold coin
        c.beginPath()
        c.ellipse(
            this.position.x + this.width / 2,
            this.position.y + this.height / 2,
            this.width / 2,
            this.height / 2,
            0,
            0,
            Math.PI * 2
        )

        c.fillStyle = 'gold'
        c.fill()

        // Draws the coin's outline
        c.strokeStyle = '#b8860b'
        c.lineWidth = 3
        c.stroke()

        // Draws the coin's centre detail
        c.fillStyle = '#b8860b'
        c.fillRect(
            this.position.x + 12,
            this.position.y + 10,
            6,
            20
        )

        c.restore()
    }
}

// ==================================================
// GENERIC OBJECT CLASS (BACKGROUND AND HILLS)
// ==================================================

// Uses object-oriented programming to manage
// decorative objects such as backgrounds and hills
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

// ==================================================
// INITIAL GAME OBJECTS
// ==================================================

const platformImage = platform

// Creates a new player object from the Player class
let player = new Player()

// ==================================================
// INITIAL GROUND PLATFORMS
// ==================================================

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

// ==================================================
// INITIAL BACKGROUND AND HILLS
// ==================================================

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

// ==================================================
// COIN GENERATION
// ==================================================

// Generates three collectible coins above a platform
function generateCoins(platform) {

    // Loops three times to generate three coins
    for (let i = 1; i <= 3; i++) {

        // Creates a new coin object and adds it to the coins array
        coins.push(
            new Coin({

                // Associates the coin with its platform
                platform: platform,

                // Spaces the coins evenly and centres them horizontally
                offsetX: (platform.width / 4) * i - 15
            })
        )
    }
}

// ==================================================
// LEVEL INITIALISATION AND RESTART
// ==================================================

// Initialises and resets the game to its starting state
function init() {

// ==================================================
// RESET PLAYER
// ==================================================

// Creates a new player object from the Player class
player = new Player()

// ==================================================
// STARTING PLATFORM LAYOUT (LEVEL DESIGN)
// ==================================================

// Creates an array of ground and elevated platforms
platforms = [

    // ==================================================
    // STARTING GROUND PLATFORMS
    // ==================================================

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
        x: platform.width * 2 + getCurrentLevel().groundGap - 3,
        y: 470,
        image: platform
    }),

// ==================================================
// STARTING ELEVATED PLATFORMS
// ==================================================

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

// ==================================================
// SET LEVEL BACKGROUND AND HILLS
// ==================================================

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

// ==================================================
// STARTING ENEMY PLACEMENT
// ==================================================

// Creates the enemies at the beginning of the level
enemies = [
    new Enemy({
        platform: platforms[1],
        type: 'goomba'
    }),

    new Enemy({
        platform: platforms[2],
        type: 'koopa'
    })
]

// ==================================================
// RESET AND GENERATE STARTING COINS
// ==================================================

// Clears all existing coins when restarting the game
coins = []

// Generates three coins above the first ground platform
generateCoins(platforms[0])

// Generates coins above the three elevated platforms
generateCoins(platforms[3])
generateCoins(platforms[4])
generateCoins(platforms[5])

// ==================================================
// RESET SCORE AND SCROLLING DISTANCE
// ==================================================

// Resets the player's score when restarting
score = 0

// Resets the scrolling distance when restarting
scrollOffSet = 0

// ==================================================
// RESET LEVEL CHECKPOINTS
// ==================================================

// Resets checkpoints when starting or restarting a level
resetCheckpoints()

}

// ==================================================
// MOVEMENT KEY STATES
// ==================================================

// Tracks which movement keys are pressed
const keys = {
    right: {
        pressed: false
    },
    left: {
        pressed: false
    },
}

// ==================================================
// GAME STATE AND PROGRESSION VARIABLES
// ==================================================

// Tracks how far the game world has scrolled horizontally
let scrollOffSet = 0

// Tracks whether the player has won
let gameWon = false

// Tracks when the player has died
let gameOver = false

// Stores all enemies currently in the game
let enemies = []

// Stores all collectible coins currently in the game
let coins = []

// Tracks the player's current score
let score = 0

// ==================================================
// DRAW LEVEL FINISH FLAG
// ==================================================

// Draws the finish flag onto the canvas
function drawFinishFlag() {

    // Calculates the finish position for the selected level
    const finishLineX =
        getCurrentLevel().finishDistance - scrollOffSet

    // Draws the flagpole
    c.fillStyle = 'white'
    c.fillRect(finishLineX, 270, 8, 200)

    // Draws the checkered flag using rows and columns
    for (let row = 0; row < 4; row++) {
        for (let col = 0; col < 6; col++) {

            // Alternates between black and white squares
            c.fillStyle =
                (row + col) % 2 === 0 ? 'white' : 'black'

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
}

// ==================================================
// MAIN GAME ANIMATION LOOP
// ==================================================

function animate() {
    requestAnimationFrame(animate)

    // ==================================================
    // MAIN MENU SCREEN
    // ==================================================

    // Displays the main menu
    if (currentScreen === 'menu') {
        drawMainMenu()
        return
    }

    // ==================================================
    // WORLD MAP SCREEN
    // ==================================================

    // Displays the world map
    if (currentScreen === 'map') {
        drawWorldMap()
        return
    }

    // ==================================================
    // END CREDITS SCREEN
    // ==================================================

    // Displays the credits after completing the game
    if (currentScreen === 'credits') {
        drawCredits()
        return
    }

    // ==================================================
    // CLEAR CANVAS AND DRAW LEVEL BACKGROUND
    // ==================================================

    c.fillStyle = 'white'
    
    // Clears the canvas before drawing the next frame
    c.fillRect(0, 0, canvas.width, canvas.height)

// Draws the background across the entire canvas
c.drawImage(background, 0, 0, canvas.width, canvas.height)

// ==================================================
// PLAYER DEFEAT SCREEN
// ==================================================

// Displays the defeat animation without updating the game world
if (player.isDefeated) {

    // Draws the decorative objects
    genericObjects.forEach(object => {
        if (object.image !== background) object.draw()
    })

    // Draws the platforms
    platforms.forEach(platform => platform.draw())

    // Draws checkpoints during the defeat animation
    drawCheckpoints()

    // Draws the remaining coins during the defeat animation
    coins.forEach(coin => coin.draw())

    // Draws the enemies without moving them
    enemies.forEach(enemy => enemy.draw())

    // Plays the player's defeat animation
    player.playLoseAnimation()

    // Displays the game over message after the final sprite
    if (player.loseFrame === loseSprites.length - 1) {
        c.fillStyle = 'red'
        c.font = 'bold 50px Arial'
        c.textAlign = 'center'
         c.fillText('Game Over!', canvas.width / 2, 70)
    }

    // Displays the player's final score
    c.fillStyle = 'white'
    c.font = 'bold 28px Arial'
    c.textAlign = 'left'
    c.fillText('Score: ' + score, 20, 40)

    // Prevents normal gameplay from continuing
    return
}

// ==================================================
// DRAW HILLS (PARALLAX SCROLLING)
// ==================================================

// Draws the hills separately for parallax scrolling
genericObjects.forEach(genericObject => {
    if (genericObject.image !== background) {
        genericObject.draw()
    }
})

    // ==================================================
    // DRAW LEVEL PLATFORMS
    // ==================================================

    platforms.forEach(platform => {
        // Draws the platform onto the canvas
        platform.draw()
    })

    // ==================================================
    // DRAW LEVEL CHECKPOINTS
    // ==================================================

    // Displays the checkpoint flags
    drawCheckpoints()

    // ==================================================
    // DRAW LEVEL COINS
    // ==================================================

    // Loops through all coins in the coins array
coins.forEach(coin => {

    // Draws each uncollected coin onto the canvas
    coin.draw()
})

// ==================================================
// PAUSE MENU AND FREEZE GAMEPLAY
// ==================================================

// Freezes gameplay while the pause menu is open
if (gamePaused) {

    // Draws the enemies without updating their movement
    enemies.forEach(enemy => enemy.draw())

    // Draws the player without updating movement or physics
    player.draw()

    // Draws the finish flag
    drawFinishFlag()

    // Displays the pause menu
    drawPauseMenu()

    // Prevents gameplay updates
    return
}

// ==================================================
// LEVEL VICTORY SCREEN
// ==================================================

// Displays the victory animation without updating the game world
if (gameWon) {

    // Draws the enemies without moving them
    enemies.forEach(enemy => enemy.draw())

    // Draws the finish flag
    drawFinishFlag()

    // Plays the player's victory animation
    player.playVictoryAnimation()

    // Displays the victory message
    c.fillStyle = 'gold'
    c.font = 'bold 50px Arial'
    c.textAlign = 'center'
    
    // Displays the victory message at the top centre
    c.fillText('You win!', canvas.width / 2, 70)

    // Displays the player's final score
    c.fillStyle = 'white'
    c.font = 'bold 28px Arial'
    c.textAlign = 'left'
    c.fillText('Score: ' + score, 20, 40)

    // Prevents normal gameplay from continuing
    return
}

    // ==================================================
    // PLAYER SPRITE SELECTION
    // ==================================================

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

    // ==================================================
    // TRACK PREVIOUS POSITION AND UPDATE PLAYER
    // ==================================================

    // Stores the player's bottom position before moving
    const previousPlayerBottom =
        player.position.y + player.height

    // Stores whether the player was falling before moving
    const playerWasFalling = player.velocity.y > 0

    // Updates the player's position and appearance
    player.update()


// ==================================================
// PLAYER MOVEMENT AND WORLD SCROLLING
// ==================================================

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

        // Moves enemies left when the world scrolls forward
        enemies.forEach(enemy => {
            enemy.position.x -= player.speed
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

        // Moves enemies right when the world scrolls backwards
enemies.forEach(enemy => {
    enemy.position.x += player.speed
})

        // Moves the background and hills right at a slower speed
        genericObjects.forEach(genericObject => {
            genericObject.position.x += player.speed * 0.66
        })
    }
}

// ==================================================
// FIND LAST GROUND PLATFORM
// ==================================================

// Finds the last ground platform
const groundPlatforms = platforms.filter(platform => {
    return platform.position.y === 470
})

const lastPlatform = groundPlatforms[groundPlatforms.length - 1]

// ==================================================
// DYNAMIC PLATFORM GENERATION (LEVEL DESIGN)
// ==================================================

// Generates new ground and elevated platforms
if (lastPlatform.position.x + lastPlatform.width < canvas.width) {

    // Calculates the next platform position using the level's gap size
    const nextX =
        lastPlatform.position.x +
        lastPlatform.width +
        getCurrentLevel().groundGap

// Creates a new ground platform
const newPlatform = new Platform({
    x: nextX,
    y: 470,
    image: platform
})

// Adds the new platform to the platforms array
platforms.push(newPlatform)

// ==================================================
// DYNAMIC ENEMY GENERATION
// ==================================================

// Randomly selects an enemy type
const enemyType = Math.random() < 0.5
    ? 'goomba'
    : 'koopa'

// Generates an enemy on the new platform
enemies.push(
    new Enemy({
        platform: newPlatform,
        type: enemyType
    })
)

    // ==================================================
    // DYNAMIC ELEVATED PLATFORM GENERATION
    // ==================================================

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

// ==================================================
// DYNAMIC COIN GENERATION
// ==================================================

    // Generates coins above the second-last platform
    generateCoins(platforms[platforms.length - 2])

    // Generates coins above the last platform
    generateCoins(platforms[platforms.length - 1])

    // ==================================================
    // DYNAMIC CHECKPOINT GENERATION
    // ==================================================

    // Generates checkpoints on newly created ground platforms
    registerCheckpoints()


}

// ==================================================
// ENEMY COLLISION DETECTION
// ==================================================

// Updates all enemies and checks for player collisions
enemies.forEach(enemy => {

    // Updates the enemy's movement and animation
    enemy.update()

    // Ignores collisions with defeated enemies
    if (enemy.defeated || gameOver || gameWon) return

    // Checks whether the player overlaps the enemy horizontally
    const horizontalCollision =
        player.position.x + player.width > enemy.position.x &&
        player.position.x < enemy.position.x + enemy.width

    // Checks whether the player overlaps the enemy vertically
    const verticalCollision =
        player.position.y + player.height > enemy.position.y &&
        player.position.y < enemy.position.y + enemy.height

    // Checks whether the player landed on top of the enemy
    const stompCollision =
        horizontalCollision &&
        playerWasFalling &&
        previousPlayerBottom <= enemy.position.y &&
        player.position.y + player.height >= enemy.position.y

    // ==================================================
    // ENEMY STOMP AND SCORE REWARDS
    // ==================================================

    if (stompCollision) {

        // Defeats the enemy
        enemy.stomp()

        // Plays the enemy stomp sound effect
        playSound(stompSound)

        // Awards points depending on the enemy type
        if (enemy.type === 'goomba') {

            // Awards 100 points for defeating a Goomba
            score += 100

        } else if (enemy.type === 'koopa') {

            // Awards 200 points for defeating a Koopa
            score += 200
        }

        // Makes the player bounce after stomping the enemy
        player.velocity.y = -12

    // ==================================================
    // PLAYER DEFEAT FROM ENEMY COLLISION
    // ==================================================

    } else if (horizontalCollision && verticalCollision) {

    // Triggers the game over state
    gameOver = true

    // Activates the player's defeat animation
    player.isDefeated = true

    // Plays the player's defeat sound effect
    playSound(defeatSound)

    // Resets the defeat animation
    player.loseFrame = 0
    player.loseFrameCounter = 0

    // Stops the player's movement
    player.velocity.x = 0
    player.velocity.y = 0

    // Clears the movement key states
    keys.left.pressed = false
    keys.right.pressed = false

    // Respawns the player after the defeat animation
    setTimeout(() => {
        respawnPlayer()
    }, 2500)
}})

// ==================================================
// REMOVE DEFEATED GOOMBAS
// ==================================================

// Removes squashed Goombas after approximately half a second
enemies = enemies.filter(enemy => {
    return !(
        enemy.type === 'goomba' &&
        enemy.defeated &&
        enemy.defeatTimer > 30
    )
})

// ==================================================
// PLATFORM COLLISION AND GROUNDED STATE
// ==================================================

// Resets the grounded state before checking collisions
player.isGrounded = false

// Calculates the player's foot collision area
const feetLeft =
    player.position.x + player.width / 2 - 12

const feetRight =
    player.position.x + player.width / 2 + 12

// Checks for collisions with every platform
platforms.forEach(platform => {
    if (
        previousPlayerBottom <= platform.position.y &&
        player.position.y + player.height >= platform.position.y &&
        feetRight > platform.position.x &&
        feetLeft < platform.position.x + platform.width &&
        player.velocity.y >= 0
    ) {
        // Stops the player from falling
        player.velocity.y = 0

        // Positions the player on top of the platform
        player.position.y = platform.position.y - player.height

        // Allows the player to jump again
        player.isGrounded = true
    }
})

// ==================================================
// COIN COLLISION AND COLLECTION
// ==================================================

// Loops through all collectible coins
coins.forEach(coin => {

    // Ignores collected coins and prevents collection
    // when the player has won or lost the game
    if (coin.collected || gameOver || gameWon) return

    // Checks whether the player overlaps the coin horizontally
    const horizontalCollision =
        player.position.x + player.width > coin.position.x &&
        player.position.x < coin.position.x + coin.width

    // Checks whether the player overlaps the coin vertically
    const verticalCollision =
        player.position.y + player.height > coin.position.y &&
        player.position.y < coin.position.y + coin.height

    // Checks whether the player has touched the coin
    if (horizontalCollision && verticalCollision) {

        // Marks the coin as collected so it disappears
        coin.collected = true

        // Increases the player's score by 50 points
        score += 50

        // Plays the coin collection sound effect
        playSound(coinSound)
    }
})

// ==================================================
// CHECKPOINT COLLISION AND ACTIVATION
// ==================================================

// Checks whether the player has reached a checkpoint
checkCheckpointActivation()

// Displays the checkpoint activation message
drawCheckpointMessage()

// ==================================================
// CALCULATE AND DRAW FINISH FLAG
// ==================================================

// Calculates the finish position for the selected level
const finishLineX =
    getCurrentLevel().finishDistance - scrollOffSet

// Draws the finish flag
drawFinishFlag()

// ==================================================
// LEVEL COMPLETION AND VICTORY STATE
// ==================================================

// Detects when the player reaches the finish flag
if (player.position.x + player.width >= finishLineX && !gameOver && !gameWon) {

    // Activates the victory state
    gameWon = true

    // Plays the level completion sound effect
    playSound(victorySound)

    // Resets the victory animation counters
    player.victoryFrame = 0
    player.victoryFrameCounter = 0

    // Stops the player's movement
    player.velocity.x = 0
    player.velocity.y = 0

    // Clears the movement key states
    keys.left.pressed = false
    keys.right.pressed = false

    // Saves the current level as completed
    completeLevel(currentLevelId)

// ==================================================
// RETURN TO WORLD MAP AFTER VICTORY
// ==================================================

// Returns to the world map after the victory animation
setTimeout(() => {

    // Stops the current level's soundtrack
    stopLevelMusic()

    // Resets the victory state
    gameWon = false

    // Displays the credits after completing the final planet
    if (currentLevelId === 4) {
        startCredits()
    } else {
        currentScreen = 'map'

        // Restarts the menu music
        playMenuMusic()
    }

}, 5000)
}

// ==================================================
// DEATH PIT DETECTION AND CHECKPOINT RESPAWN
// ==================================================

// Checks if the player has fallen into a death pit
if (player.position.y > canvas.height && !gameOver && !gameWon) {

    gameOver = true

    // Stops horizontal movement
    player.velocity.x = 0

    // Clears the movement keys
    keys.left.pressed = false
    keys.right.pressed = false

    // Plays the falling sound effect
    playSound(fallSound)

    // Respawns the player after 2 seconds
    setTimeout(() => {
        respawnPlayer()
    }, 2000)
}

// ==================================================
// DEATH PIT GAME OVER MESSAGE
// ==================================================

// Displays the standard game-over message when falling into a pit
if (gameOver && !player.isDefeated) {
    c.fillStyle = 'red'
    c.font = 'bold 50px Arial'
    c.textAlign = 'center'
    c.fillText('Game Over!', canvas.width / 2, 70)
}

// ==================================================
// SCORE DISPLAY
// ==================================================

// Sets the appearance of the score counter
c.fillStyle = 'white'
c.font = 'bold 28px Arial'
c.textAlign = 'left'

// Displays the player's current score
c.fillText('Score: ' + score, 20, 40)

// ==================================================
// LEVEL PROGRESS AND PROGRESS BAR
// ==================================================

// Calculates the player's progress through the level
const progress = Math.min(
    100,
    Math.max(0, Math.floor(
        ((scrollOffSet + player.position.x + player.width) /
        getCurrentLevel().finishDistance) * 100
    ))
)

// Displays the current level name and progress
c.textAlign = 'right'
c.font = 'bold 22px Arial'

c.fillText(
    getCurrentLevel().name + ' - ' + progress + '%',
    canvas.width - 20,
    40
)

// Draws the progress bar background
c.fillStyle = 'rgba(0, 0, 0, 0.5)'
c.fillRect(canvas.width - 270, 55, 250, 15)

// Draws the completed portion of the progress bar
c.fillStyle = '#22c55e'
c.fillRect(
    canvas.width - 270,
    55,
    250 * (progress / 100),
    15
)

// ==================================================
// GAMEPLAY PAUSE BUTTON
// ==================================================

// Displays the pause button during active gameplay
if (!gameOver && !gameWon && !gamePaused) {
    drawGameplayPauseButton()
}

} // Closes the animate function


// ==================================================
// LOAD GAME ASSETS BEFORE STARTING
// ==================================================

// Waits for all game assets to finish loading
Promise.all([
    platform.decode(),
    hills.decode(),
    background.decode(),
    platformSmallTall.decode(),
    spriteRunRight.decode(),
    spriteRunLeft.decode(),
    spriteStandRight.decode(),
    spriteStandLeft.decode(),

    // Waits for the enemy sprites to finish loading
    goombaWalk1.decode(),
    goombaWalk2.decode(),
    goombaSquashed.decode(),
    koopaWalk1.decode(),
    koopaWalk2.decode(),
    koopaShell.decode(),

    // Waits for all eight defeat sprites to finish loading
...loseSprites.map(image => image.decode()),

// Waits for all eight victory sprites to finish loading
...victorySprites.map(image => image.decode())
]).then(() => {

// ==================================================
// MOUSE CLICK HANDLING
// ==================================================

// Handles mouse clicks based on the current screen
canvas.addEventListener('click', event => {

    // Handles clicks on the credits screen
    if (currentScreen === 'credits') {
        handleCreditsClick(event)
        return
    }

    if (currentScreen === 'menu') {
        handleMainMenuClick(event)

    } else if (currentScreen === 'map') {
        handleWorldMapClick(event)

    } else if (currentScreen === 'playing') {
        handlePauseMenuClick(event)
    }
})

// ==================================================
// MOUSE MOVEMENT AND HOVER HANDLING
// ==================================================

// Handles mouse movement and button hover effects
canvas.addEventListener('mousemove', event => {

    // Handles hover effects on the credits screen
    if (currentScreen === 'credits') {
        handleCreditsMouseMove(event)
        return
    }

    if (currentScreen === 'menu') {
        handleMainMenuMouseMove(event)

    } else if (currentScreen === 'map') {
        handleWorldMapMouseMove(event)

    } else if (currentScreen === 'playing') {
        handlePauseMenuMouseMove(event)
    }
})

// ==================================================
// START MENU MUSIC AND ANIMATION LOOP
// ==================================================

// Attempts to start the main menu music
playMenuMusic()

// Starts the animation loop
animate()

// ==================================================
// TEMPORARY CREDITS TESTING
// ==================================================

// Opens the credits screen when pressing C
// window.addEventListener('keydown', event => {

//     if (event.code === 'KeyC' && !event.repeat) {
//         startCredits()
//     }
// })

})

// ==================================================
// KEYBOARD INPUT (KEYDOWN)
// ==================================================

window.addEventListener('keydown', ({ code, repeat }) => {

    // ==================================================
    // PAUSE KEY CONTROLS
    // ==================================================

    // Toggles the pause menu using ESC or P
    if (code === 'Escape' || code === 'KeyP') {

        if (!repeat) {
            togglePause()
        }

        return
    }

    // ==================================================
    // GAMEPLAY INPUT RESTRICTIONS
    // ==================================================

    // Prevents gameplay controls while paused or outside gameplay
    if (
        currentScreen !== 'playing' ||
        gameOver ||
        gameWon ||
        gamePaused
    ) return

    switch (code) {

        // ==================================================
        // MOVE LEFT (A KEY)
        // ==================================================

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

    // ==================================================
    // DOWN KEY (S KEY)
    // ==================================================

    case 'KeyS':
        console.log('down') // Displays "down" in the browser console
        break // Exits the current switch case

    // ==================================================
    // MOVE RIGHT (D KEY)
    // ==================================================

    case 'KeyD':
        console.log('right')
        keys.right.pressed = true // Marks the right movement key as pressed
        player.currentSprite = player.sprites.run.right // Switches the player to the right-facing running sprite
        player.currentCropWidth = player.sprites.run.cropWidth  // Sets the crop width for each running animation frame
        player.width = player.sprites.run.width // Sets the player's displayed width to the running sprite width

        break // Exits the current switch case

// ==================================================
// JUMP CONTROL (W KEY) - PREVENT UNLIMITED JUMPING
// ==================================================

case 'KeyW':

    // Only allows jumping when standing on a platform
    if (player.isGrounded && !repeat) {

        // Launches the player upwards
        player.velocity.y = -25

        // Prevents another jump until the player lands
        player.isGrounded = false

        // Plays the player's jumping sound effect
        playSound(jumpSound)
    }

    break
    }
})

// ==================================================
// KEYBOARD INPUT (KEYUP)
// ==================================================

// Handles keyboard releases
window.addEventListener('keyup', ({ code }) => {

        // Ignores keyboard releases while paused
    if (currentScreen !== 'playing' || gamePaused) return
    //console.log(keyCode)

switch (code) {

    // ==================================================
    // STOP MOVING LEFT
    // ==================================================

    case 'KeyA':
        console.log('left')
        keys.left.pressed = false // Stops the player from moving left
        player.currentSprite = player.sprites.stand.left // Switches the player to the left-facing standing sprite
        player.currentCropWidth = player.sprites.stand.cropWidth // Sets the crop width to the standing sprite's frame width
        player.width = player.sprites.stand.width // Sets the player's displayed width to the standing width
        break

    // ==================================================
    // RELEASE DOWN KEY
    // ==================================================

    case 'KeyS':
        console.log('down') // Detects when S is released
        break

    // ==================================================
    // STOP MOVING RIGHT
    // ==================================================

    case 'KeyD':
        console.log('right')
        keys.right.pressed = false // Stops the player from moving right
        player.currentSprite = player.sprites.stand.right
        player.currentCropWidth = player.sprites.stand.cropWidth
        player.width = player.sprites.stand.width
            break

    // ==================================================
    // RELEASE JUMP KEY
    // ==================================================

    case 'KeyW':
        // Prevents another jump when W is released
        break
    }
})

