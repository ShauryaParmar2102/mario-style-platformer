
// ==================================================
// CHECKPOINT VARIABLES
// ==================================================

// Stores the checkpoints for the current level
let checkpoints = []

// Stores the most recently activated checkpoint
let activeCheckpoint = null

// Controls the checkpoint message duration
let checkpointMessageFrames = 0

// ==================================================
// RESET CHECKPOINTS
// ==================================================

function resetCheckpoints() {

    // Clears checkpoints from the previous attempt
    checkpoints = []
    activeCheckpoint = null
    checkpointMessageFrames = 0

    // Generates checkpoints on available platforms
    registerCheckpoints()
}

// ==================================================
// CHECKPOINT GENERATION AND PLACEMENT (LEVEL DESIGN)
// ==================================================

function registerCheckpoints() {

    // Gets the selected level configuration
    const level = getCurrentLevel()

    // Finds ground platforms suitable for checkpoints
    const groundPlatforms = platforms.filter(platform =>
        platform.position.y === 470 &&
        platform.width >= 200
    )

    // Loops through the configured checkpoint distances
    for (const distance of level.checkpointDistances || []) {

        // Prevents duplicate checkpoints
        if (checkpoints.some(checkpoint =>
            checkpoint.target === distance
        )) continue

        // Finds a suitable ground platform
        for (const ground of groundPlatforms) {

            // Calculates the platform's world position
            const left = ground.position.x + scrollOffSet
            const right = left + ground.width

            // Keeps the checkpoint away from platform edges
            const margin = 100

            // Calculates a safe checkpoint position
            const worldX = Math.max(distance, left + margin)

            // Skips unsuitable checkpoint positions
            if (
                worldX > right - margin ||
                worldX >= level.finishDistance - 100
            ) continue

            // Creates the checkpoint
            checkpoints.push({
                target: distance,
                worldX: worldX,
                platform: ground,
                activated: false
            })

            // Removes enemies from the checkpoint platform
            enemies = enemies.filter(enemy =>
                enemy.platform !== ground
            )

            break
        }
    }
}

// ==================================================
// DRAW CHECKPOINT FLAGS
// ==================================================

function drawCheckpoints() {

    checkpoints.forEach(checkpoint => {

        // Calculates the checkpoint's screen position
        const x = checkpoint.worldX - scrollOffSet
        const y = checkpoint.platform.position.y

        // Skips checkpoints outside the screen
        if (x < -100 || x > canvas.width + 100) return

        // Saves the current canvas settings
        c.save()

        // Creates a glow when activated
        if (checkpoint.activated) {
            c.shadowColor = '#22c55e'
            c.shadowBlur = 20
        }

        // Draws the flagpole
        c.fillStyle = 'white'
        c.fillRect(x, y - 100, 6, 100)

        // Changes the flag colour when activated
        c.fillStyle = checkpoint.activated
            ? '#22c55e'
            : '#94a3b8'

        // Draws the checkpoint flag
        c.beginPath()
        c.moveTo(x + 6, y - 100)
        c.lineTo(x + 55, y - 100)
        c.lineTo(x + 40, y - 80)
        c.lineTo(x + 55, y - 60)
        c.lineTo(x + 6, y - 60)
        c.closePath()
        c.fill()

        // Removes the glowing effect
        c.shadowBlur = 0

        // Displays the checkpoint symbol
        c.fillStyle = 'white'
        c.font = 'bold 22px Arial'
        c.textAlign = 'center'

        c.fillText(
            checkpoint.activated ? '✓' : '?',
            x + 28,
            y - 73
        )

        // Displays the checkpoint label
        c.font = 'bold 16px Arial'

        c.fillText(
            'CHECKPOINT',
            x + 25,
            y - 115
        )

        // Restores the original canvas settings
        c.restore()
    })
}

// ==================================================
// CHECKPOINT COLLISION AND ACTIVATION
// ==================================================

function checkCheckpointActivation() {

    // Prevents activation after winning or losing
    if (gameOver || gameWon) return

    checkpoints.forEach(checkpoint => {

        // Prevents activating the same checkpoint twice
        if (checkpoint.activated) return

        // Prevents an earlier checkpoint replacing a later one
        if (
            activeCheckpoint &&
            checkpoint.worldX <= activeCheckpoint.worldX
        ) return

        // Calculates the checkpoint's screen position
        const x = checkpoint.worldX - scrollOffSet

        // Checks whether the player has reached the checkpoint
        if (
            player.position.x + player.width >= x &&
            player.position.x <= x + 55 &&
            player.position.y + player.height <=
                checkpoint.platform.position.y + 1
        ) {

            // Activates the checkpoint
            checkpoint.activated = true

            // Saves the latest respawn location
            activeCheckpoint = checkpoint

            // Displays the checkpoint message
            checkpointMessageFrames = 120

            // Plays the existing coin sound effect
            playSound(coinSound)
        }
    })
}

// ==================================================
// CHECKPOINT ACTIVATION MESSAGE
// ==================================================

function drawCheckpointMessage() {

    // Prevents the message from appearing indefinitely
    if (checkpointMessageFrames <= 0) return

    c.save()

    // Sets the message appearance
    c.fillStyle = '#22c55e'
    c.font = 'bold 32px Arial'
    c.textAlign = 'center'

    // Displays the checkpoint message
    c.fillText(
        'Checkpoint reached!',
        canvas.width / 2,
        110
    )

    c.restore()

    // Reduces the remaining message duration
    checkpointMessageFrames--
}

// ==================================================
// RESPAWN PLAYER AT LAST CHECKPOINT
// ==================================================

function respawnPlayer() {

    // Clears the movement keys
    keys.left.pressed = false
    keys.right.pressed = false

    // Restarts the level if no checkpoint has been activated
    if (!activeCheckpoint) {
        init()
        gameOver = false
        return
    }

    // Calculates the checkpoint's scrolling position
    const newScrollOffSet = Math.max(
        0,
        activeCheckpoint.worldX - 400
    )

    // Calculates how far the world needs to move
    const difference = scrollOffSet - newScrollOffSet

    // Repositions all platforms
    platforms.forEach(platform => {
        platform.position.x += difference
    })

    // Repositions all enemies
    enemies.forEach(enemy => {
        enemy.position.x += difference
    })

    // Repositions the background scenery
    genericObjects.forEach(object => {
        object.position.x += difference * 0.66
    })

    // Updates the scrolling distance
    scrollOffSet = newScrollOffSet

    // Creates a fresh player object
    player = new Player()

    // Sets the standing sprite width
    player.width = player.sprites.stand.width

    // Positions the player at the checkpoint
    player.position.x =
        activeCheckpoint.worldX -
        scrollOffSet -
        player.width / 2

    // Places the player on top of the checkpoint platform
    player.position.y =
        activeCheckpoint.platform.position.y -
        player.height

    // Allows the player to jump again
    player.isGrounded = true

    // Clears the game over state
    gameOver = false

    // Clears the checkpoint message
    checkpointMessageFrames = 0
}
