// Game variables
let snake, food, direction, nextDirection, gameOver, score, gameInterval;
const canvas = document.getElementById('game-board');
const ctx = canvas.getContext('2d');
const scoreElement = document.getElementById('score');
const startGameButton = document.getElementById('start-game');
const gameOverMessage = document.getElementById('game-over-message');
const gameOverlay = document.getElementById('game-overlay');

// Resize the canvas
function resizeCanvas() {
    canvas.width = Math.min(window.innerWidth * 0.9, 400);
    canvas.height = Math.min(window.innerHeight * 0.6, 400);
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

// Start the game
function startGame() {
    stopAllSounds();
    gameOverlay.style.display = 'none';
    gameOverMessage.style.display = 'none';
    snake = [{x: 50, y: 50}, {x: 40, y: 50}, {x: 30, y: 50}];
    food = generateFood();
    direction = 'RIGHT';
    nextDirection = 'RIGHT';
    gameOver = false;
    score = 0;
    scoreElement.textContent = 'Score: 0';
    clearInterval(gameInterval);
    gameInterval = setInterval(updateGame, 100);
}

// Generate food at random positions
function generateFood() {
    return {
        x: Math.floor(Math.random() * (canvas.width / 10)) * 10,
        y: Math.floor(Math.random() * (canvas.height / 10)) * 10
    };
}

// Draw the snake
function drawSnake() {
    ctx.fillStyle = '#0f0';
    ctx.shadowColor = '#0f0';
    ctx.shadowBlur = 10;
    snake.forEach(part => ctx.fillRect(part.x, part.y, 10, 10));
}

// Draw the food
function drawFood() {
    ctx.fillStyle = 'crimson';
    ctx.shadowColor = 'crimson';
    ctx.shadowBlur = 10;
    ctx.fillRect(food.x, food.y, 10, 10);
}

// Update the game state
function updateGame() {
    if (gameOver) {
        clearInterval(gameInterval);
        stopAllSounds();
        gameOverlay.style.display = 'block';
        gameOverMessage.style.display = 'block';
        gameOverSound.play();
        return;
    }

    direction = nextDirection;
    let head = { ...snake[0] };

    // Move snake based on the current direction
    if (direction === 'RIGHT') head.x += 10;
    if (direction === 'LEFT') head.x -= 10;
    if (direction === 'UP') head.y -= 10;
    if (direction === 'DOWN') head.y += 10;

    // Wrap snake around walls
    if (head.x < 0) head.x = canvas.width - 10;
    if (head.x >= canvas.width) head.x = 0;
    if (head.y < 0) head.y = canvas.height - 10;
    if (head.y >= canvas.height) head.y = 0;

    // Check if the snake has collided with itself
    if (snake.some(segment => segment.x === head.x && segment.y === head.y)) {
        gameOver = true;
        stopAllSounds();
        gameOverSound.play();
        return;
    }

    snake.unshift(head);

    // If the snake eats food
    if (head.x === food.x && head.y === food.y) {
        score++;
        scoreElement.textContent = `Score: ${score}`;
        stopAllSounds();
        eatSound.play();
        food = generateFood();
    } else {
        snake.pop();
    }

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    drawSnake();
    drawFood();
}

// Handle direction changes from arrow buttons
function changeDirection(event) {
    const key = event.keyCode;
    if (key === 37 && direction !== 'RIGHT') nextDirection = 'LEFT';
    if (key === 38 && direction !== 'DOWN') nextDirection = 'UP';
    if (key === 39 && direction !== 'LEFT') nextDirection = 'RIGHT';
    if (key === 40 && direction !== 'UP') nextDirection = 'DOWN';
    stopAllSounds();
    moveSound.play();
}

// Button listeners for mobile controls
document.getElementById('btn-up').addEventListener('click', () => changeDirection({ keyCode: 38 }));
document.getElementById('btn-left').addEventListener('click', () => changeDirection({ keyCode: 37 }));
document.getElementById('btn-down').addEventListener('click', () => changeDirection({ keyCode: 40 }));
document.getElementById('btn-right').addEventListener('click', () => changeDirection({ keyCode: 39 }));

document.addEventListener('keydown', changeDirection);
startGameButton.addEventListener('click', startGame);