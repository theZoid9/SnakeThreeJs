export class UIManager {
    constructor() {
        this.scoreEl = document.getElementById('score');
        this.highScoreEl = document.getElementById('high-score');
        this.finalScoreEl = document.getElementById('final-score');
        this.startScreen = document.getElementById('start-screen');
        this.gameOverScreen = document.getElementById('game-over-screen');
        
        this.highScore = localStorage.getItem('snakeHighScore') || 0;
        this.highScoreEl.innerText = this.highScore;
    }

    updateScore(score) {
        this.scoreEl.innerText = score;
    }

    showStartScreen() {
        this.startScreen.classList.remove('hidden');
    }

    hideStartScreen() {
        this.startScreen.classList.add('hidden');
    }

    showGameOver(finalScore) {
        this.finalScoreEl.innerText = finalScore;
        
        if (finalScore > this.highScore) {
            this.highScore = finalScore;
            localStorage.setItem('snakeHighScore', this.highScore);
            this.highScoreEl.innerText = this.highScore;
        }
        
        this.gameOverScreen.classList.remove('hidden');
    }

    hideGameOver() {
        this.gameOverScreen.classList.add('hidden');
    }

    setupButtons(onStart, onRestart) {
        document.getElementById('start-btn').addEventListener('click', () => {
            this.hideStartScreen();
            onStart();
        });
        document.getElementById('restart-btn').addEventListener('click', () => {
            this.hideGameOver();
            onRestart();
        });
    }
}