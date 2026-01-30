export class UIManager {
    constructor() {
        // Match HTML IDs exactly
        this.scoreEl = document.getElementById('score');
        this.highScoreEl = document.getElementById('high-score');
        this.finalScoreEl = document.getElementById('final-score');
        this.startScreen = document.getElementById('start-screen');
        this.gameOverScreen = document.getElementById('game-over-screen');
        
        // High Score Logic
        this.highScore = localStorage.getItem('snakeHighScore') || 0;
        if (this.highScoreEl) this.highScoreEl.innerText = this.highScore;
    }

    updateScore(score) {
        if (this.scoreEl) this.scoreEl.innerText = score;
    }

    showStartScreen() {
        if (this.startScreen) this.startScreen.classList.remove('hidden');
    }

    // Renamed from hideMenus to match specific logic
    hideStartScreen() {
        if (this.startScreen) this.startScreen.classList.add('hidden');
        if (this.gameOverScreen) this.gameOverScreen.classList.add('hidden');
    }

    showGameOver(finalScore) {
        if (this.finalScoreEl) this.finalScoreEl.innerText = finalScore;
        
        if (finalScore > this.highScore) {
            this.highScore = finalScore;
            localStorage.setItem('snakeHighScore', this.highScore);
            if (this.highScoreEl) this.highScoreEl.innerText = this.highScore;
        }
        
        if (this.gameOverScreen) this.gameOverScreen.classList.remove('hidden');
    }

    hideGameOver() {
        if (this.gameOverScreen) this.gameOverScreen.classList.add('hidden');
    }

    setupButtons(onStart, onRestart) {
        const startBtn = document.getElementById('start-btn');
        const restartBtn = document.getElementById('restart-btn');

        if (startBtn) {
            startBtn.addEventListener('click', () => {
                this.hideStartScreen();
                onStart();
            });
        }

        if (restartBtn) {
            restartBtn.addEventListener('click', () => {
                this.hideGameOver();
                onRestart();
            });
        }
    }
}