export class InputHandler {
    constructor() {
        this.direction = { x: 1, z: 0 };
        this.nextDirection = { x: 1, z: 0 };
        this.touchStartX = 0;
        this.touchStartY = 0;

        this.initListeners();
    }

    initListeners() {
        // Keyboard
        document.addEventListener('keydown', (e) => this.handleKey(e));
        
        // Touch
        document.addEventListener('touchstart', (e) => {
            this.touchStartX = e.changedTouches[0].screenX;
            this.touchStartY = e.changedTouches[0].screenY;
        }, {passive: false});

        document.addEventListener('touchend', (e) => {
            const touchEndX = e.changedTouches[0].screenX;
            const touchEndY = e.changedTouches[0].screenY;
            this.handleSwipe(touchEndX, touchEndY);
        }, {passive: false});
    }

    handleKey(e) {
        switch(e.key) {
            case 'ArrowUp': case 'w': case 'W':
                if (this.direction.z !== 1) this.nextDirection = { x: 0, z: -1 };
                break;
            case 'ArrowDown': case 's': case 'S':
                if (this.direction.z !== -1) this.nextDirection = { x: 0, z: 1 };
                break;
            case 'ArrowLeft': case 'a': case 'A':
                if (this.direction.x !== 1) this.nextDirection = { x: -1, z: 0 };
                break;
            case 'ArrowRight': case 'd': case 'D':
                if (this.direction.x !== -1) this.nextDirection = { x: 1, z: 0 };
                break;
        }
    }

    handleSwipe(ex, ey) {
        const dx = ex - this.touchStartX;
        const dy = ey - this.touchStartY;

        if (Math.abs(dx) > Math.abs(dy)) {
            if (dx > 0 && this.direction.x !== -1) this.nextDirection = { x: 1, z: 0 };
            else if (dx < 0 && this.direction.x !== 1) this.nextDirection = { x: -1, z: 0 };
        } else {
            if (dy > 0 && this.direction.z !== -1) this.nextDirection = { x: 0, z: 1 };
            else if (dy < 0 && this.direction.z !== 1) this.nextDirection = { x: 0, z: -1 };
        }
    }

    updateDirection() {
        this.direction = this.nextDirection;
    }

    getDirection() {
        return this.direction;
    }
    
    reset() {
        this.direction = { x: 1, z: 0 };
        this.nextDirection = { x: 1, z: 0 };
    }
}