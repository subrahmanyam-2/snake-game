// Sound effects
const moveSound = new Audio('https://www.fesliyanstudios.com/play-mp3/4386');
const eatSound = new Audio('https://www.fesliyanstudios.com/play-mp3/4394');
const gameOverSound = new Audio('https://www.fesliyanstudios.com/play-mp3/4372');

// Function to stop all sounds
function stopAllSounds() {
    moveSound.pause();
    moveSound.currentTime = 0;
    eatSound.pause();
    eatSound.currentTime = 0;
    gameOverSound.pause();
    gameOverSound.currentTime = 0;
}