import * as THREE from 'three';
import { Game } from './game/game.js';
import { loadAllTextures } from './assets/textures.js';
import { InputHandler } from './systems/input.js';
import { UIManager } from './systems/ui.js';

// 1. Setup Three.js Core
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x1a1a2e);
scene.fog = new THREE.Fog(0x1a1a2e, 10, 30);

const camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 100);
camera.position.set(0, 15, 15);

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.shadowMap.enabled = true;
document.getElementById('game-container').appendChild(renderer.domElement);

// Lighting
const ambientLight = new THREE.AmbientLight(0xffffff, 0.4);
scene.add(ambientLight);

const dirLight = new THREE.DirectionalLight(0xffffff, 0.8);
dirLight.position.set(10, 20, 10);
dirLight.castShadow = true;
dirLight.shadow.mapSize.width = 2048;
dirLight.shadow.mapSize.height = 2048;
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

    // Camera Follow
    const headPos = game.getHeadPosition();
    const targetPos = new THREE.Vector3(headPos.x * 0.7, 15, headPos.z * 0.7 + 15);
    camera.position.lerp(targetPos, 0.05);
    camera.lookAt(headPos.x * 0.5, 0, headPos.z * 0.5);

    renderer.render(scene, camera);
}

// Start Loop
animate();