import * as THREE from 'three';
import { Game } from './game/game.js';
import { loadAllTextures } from './assets/textures.js'; // Ensure this matches your filename
import { InputHandler } from './systems/input.js';
import { UIManager } from './systems/ui.js';

// 1. Setup Three.js Core
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x1a1a2e);
scene.fog = new THREE.Fog(0x1a1a2e, 10, 50); // Increased fog distance slightly

// Set Static Camera Position
const camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 100);
// Moved back to Z=20 and Y=20 to ensure the whole 20x20 board is visible
camera.position.set(0, 20, 20);
camera.lookAt(0, 0, 0); // Look at the center of the board

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.shadowMap.enabled = true;
document.getElementById('game-container').appendChild(renderer.domElement);

// Lighting
const ambientLight = new THREE.AmbientLight(0xffffff, 0.5); // Slightly brighter for static view
scene.add(ambientLight);

const dirLight = new THREE.DirectionalLight(0xffffff, 0.8);
dirLight.position.set(10, 20, 10);
dirLight.castShadow = true;
dirLight.shadow.mapSize.width = 2048;
dirLight.shadow.mapSize.height = 2048;
dirLight.shadow.camera.near = 0.5;
dirLight.shadow.camera.far = 50;
// Increase shadow camera size to cover the whole static board
const d = 15;
dirLight.shadow.camera.left = -d;
dirLight.shadow.camera.right = d;
dirLight.shadow.camera.top = d;
dirLight.shadow.camera.bottom = -d;

scene.add(dirLight);

// Resize Handler
window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});

// 2. Load Assets
const textures = loadAllTextures();

// 3. Initialize Systems
const input = new InputHandler();
const ui = new UIManager();
const game = new Game(scene, textures, input, ui);

// 4. Setup UI Events
ui.setupButtons(() => game.start(), () => game.start());

// 5. Main Loop
function animate(time) {
    requestAnimationFrame(animate);

    // Update Game Logic
    game.update(time);

    // Camera is now STATIC. 
    // We simply ensure it keeps looking at the center (0,0,0) every frame.
    // (Although strictly not needed if it never moves, it's safe to keep).
    camera.lookAt(0, 0, 0);

    renderer.render(scene, camera);
}

// Start Loop
animate();