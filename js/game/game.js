import * as THREE from 'three';

const GRID_SIZE = 20;
const INITIAL_SPEED = 150;
const SPEED_INCREMENT = 2;
const MIN_SPEED = 50;

export class Game {
    constructor(scene, textures, inputHandler, uiManager) {
        this.scene = scene;
        this.textures = textures;
        this.input = inputHandler;
        this.ui = uiManager;

        this.snake = [];
        this.snakePositions = [];
        this.fruit = null;
        this.particles = [];
        
        this.score = 0;
        this.currentSpeed = INITIAL_SPEED;
        this.gameActive = false;
        this.lastMoveTime = 0;

        this.setupEnvironment();
    }

    setupEnvironment() {
        // Floor
        const planeGeo = new THREE.PlaneGeometry(GRID_SIZE, GRID_SIZE);
        const planeMat = new THREE.MeshStandardMaterial({ map: this.textures.floor, roughness: 0.8 });
        const plane = new THREE.Mesh(planeGeo, planeMat);
        plane.rotation.x = -Math.PI / 2;
        plane.receiveShadow = true;
        this.scene.add(plane);

        const gridHelper = new THREE.GridHelper(GRID_SIZE, GRID_SIZE, 0x444444, 0x222222);
        this.scene.add(gridHelper);
    }

    start() {
        this.reset();
        this.gameActive = true;
        this.lastMoveTime = performance.now();
        
        // FIXED: Call the correct method name from ui.js
        this.ui.hideStartScreen();
        
        // Build Snake (Tail to Head)
        this.createSnakePart(-2, 0);
        this.createSnakePart(-1, 0);
        this.createSnakePart(0, 0);

        this.spawnFruit();
    }

    reset() {
        this.score = 0;
        this.currentSpeed = INITIAL_SPEED;
        this.ui.updateScore(this.score);
        this.input.reset();

        // Cleanup
        this.snake.forEach(part => this.scene.remove(part));
        if (this.fruit) this.scene.remove(this.fruit);
        this.particles.forEach(p => this.scene.remove(p));
        
        this.snake = [];
        this.snakePositions = [];
        this.fruit = null;
        this.particles = [];
    }

    createSnakePart(x, z) {
        const geo = new THREE.BoxGeometry(0.9, 0.9, 0.9);
        
        // Fail-safe for textures
        let mat;
        if (this.textures && this.textures.snake) {
            mat = new THREE.MeshStandardMaterial({ map: this.textures.snake, roughness: 0.3 });
        } else {
            mat = new THREE.MeshStandardMaterial({ color: 0x00ff00, roughness: 0.3 });
        }

        const mesh = new THREE.Mesh(geo, mat);
        mesh.position.set(x, 0.5, z);
        mesh.castShadow = true;
        mesh.receiveShadow = true;
        
        this.scene.add(mesh);
        this.snake.unshift(mesh);
        this.snakePositions.unshift({ x, z });
    }

    spawnFruit() {
        if (this.fruit) this.scene.remove(this.fruit);

        let valid = false;
        let x, z;
        while(!valid) {
            x = Math.floor(Math.random() * GRID_SIZE) - GRID_SIZE / 2;
            z = Math.floor(Math.random() * GRID_SIZE) - GRID_SIZE / 2;
            valid = !this.snakePositions.some(p => p.x === x && p.z === z);
        }

        const geo = new THREE.IcosahedronGeometry(0.4, 1);
        
        // Fail-safe for textures
        let mat;
        if (this.textures && this.textures.fruit) {
            mat = new THREE.MeshStandardMaterial({ 
                map: this.textures.fruit,
                emissive: 0xff0055,
                emissiveIntensity: 0.2,
                roughness: 0.1
            });
        } else {
            mat = new THREE.MeshStandardMaterial({ 
                color: 0xff0055,
                emissive: 0xff0055,
                emissiveIntensity: 0.5,
                roughness: 0.1
            });
        }
        
        this.fruit = new THREE.Mesh(geo, mat);
        this.fruit.position.set(x, 0.5, z);
        
        const light = new THREE.PointLight(0xff0055, 1, 4);
        this.fruit.add(light);
        
        this.scene.add(this.fruit);
    }

    createExplosion(x, z, color) {
        const count = 10;
        const geo = new THREE.BoxGeometry(0.2, 0.2, 0.2);
        const mat = new THREE.MeshBasicMaterial({ color: color });

        for (let i = 0; i < count; i++) {
            const mesh = new THREE.Mesh(geo, mat);
            mesh.position.set(x, 0.5, z);
            mesh.userData.velocity = new THREE.Vector3(
                (Math.random() - 0.5) * 0.2,
                (Math.random() - 0.5) * 0.2 + 0.2,
                (Math.random() - 0.5) * 0.2
            );
            mesh.userData.life = 1.0;
            this.scene.add(mesh);
            this.particles.push(mesh);
        }
    }

    update(time) {
        if (!this.gameActive) return;

        if (time - this.lastMoveTime > this.currentSpeed) {
            this.moveSnake();
            this.lastMoveTime = time;
        }

        if (this.fruit) {
            this.fruit.rotation.y += 0.02;
            this.fruit.rotation.z += 0.01;
            this.fruit.position.y = 0.5 + Math.sin(time * 0.003) * 0.3;
        }

        this.snake.forEach(mesh => {
            if (mesh.scale.x > 1) mesh.scale.subScalar(0.02);
            else mesh.scale.set(1, 1, 1);
        });

        for (let i = this.particles.length - 1; i >= 0; i--) {
            const p = this.particles[i];
            p.position.add(p.userData.velocity);
            p.userData.velocity.y -= 0.01;
            p.rotation.x += 0.1;
            p.userData.life -= 0.02;
            if (p.userData.life <= 0) {
                this.scene.remove(p);
                this.particles.splice(i, 1);
            }
        }
    }

    moveSnake() {
        this.input.updateDirection();
        const dir = this.input.getDirection();
        const head = this.snakePositions[0];
        
        // Fix floating point drift
        const dx = Math.sign(dir.x);
        const dz = Math.sign(dir.z);

        const newHead = { x: head.x + dx, z: head.z + dz };

        const limit = GRID_SIZE / 2;
        if (newHead.x < -limit || newHead.x >= limit || newHead.z < -limit || newHead.z >= limit) {
            this.endGame();
            return;
        }

        if (this.snakePositions.some(pos => pos.x === newHead.x && pos.z === newHead.z)) {
            this.endGame();
            return;
        }

        const ateFruit = this.fruit && Math.round(this.fruit.position.x) === newHead.x && Math.round(this.fruit.position.z) === newHead.z;

        let newMesh;
        if (ateFruit) {
            const geo = new THREE.BoxGeometry(0.9, 0.9, 0.9);
            const mat = new THREE.MeshStandardMaterial({ map: this.textures.snake, roughness: 0.3 });
            newMesh = new THREE.Mesh(geo, mat);
            newMesh.castShadow = true;
            this.scene.add(newMesh);
            
            this.createExplosion(newHead.x, newHead.z, 0xff0055);
            this.score += 10;
            this.ui.updateScore(this.score);
            if (this.currentSpeed > MIN_SPEED) this.currentSpeed -= SPEED_INCREMENT;
            
            this.spawnFruit();
        } else {
            const tailMesh = this.snake.pop();
            newMesh = tailMesh;
            this.snakePositions.pop();
        }

        newMesh.position.set(newHead.x, 0.5, newHead.z);
        newMesh.scale.set(1.1, 1.1, 1.1);
        
        this.snake.unshift(newMesh);
        this.snakePositions.unshift(newHead);
    }

    endGame() {
        this.gameActive = false;
        this.ui.showGameOver(this.score);
    }

    getHeadPosition() {
        return this.snake.length > 0 ? this.snake[0].position : new THREE.Vector3(0,0,0);
    }
}