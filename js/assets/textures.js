import * as THREE from 'three';

export function createTexture(type) {
    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 256;
    const ctx = canvas.getContext('2d');

    if (type === 'floor') {
        ctx.fillStyle = '#222';
        ctx.fillRect(0, 0, 256, 256);
        ctx.fillStyle = '#333';
        ctx.fillRect(0, 0, 128, 128);
        ctx.fillRect(128, 128, 128, 128);
    } else if (type === 'snake') {
        ctx.fillStyle = '#00ff88';
        ctx.fillRect(0, 0, 256, 256);
        ctx.fillStyle = '#00cc6a';
        for(let i=0; i<10; i++) {
            ctx.beginPath();
            ctx.arc(Math.random()*256, Math.random()*256, 20 + Math.random()*30, 0, Math.PI*2);
            ctx.fill();
        }
        ctx.strokeStyle = 'rgba(0,0,0,0.2)';
        ctx.lineWidth = 4;
        ctx.strokeRect(0,0,256,256);
    } else if (type === 'fruit') {
        const grad = ctx.createLinearGradient(0,0,256,256);
        grad.addColorStop(0, '#ff0055');
        grad.addColorStop(1, '#ff5500');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, 256, 256);
        ctx.fillStyle = 'rgba(255,255,255,0.3)';
        ctx.beginPath();
        ctx.arc(128, 128, 80, 0, Math.PI*2);
        ctx.fill();
    }

    const texture = new THREE.CanvasTexture(canvas);
    texture.magFilter = THREE.NearestFilter;
    return texture;
}

export function loadAllTextures() {
    return {
        floor: createTexture('floor'),
        snake: createTexture('snake'),
        fruit: createTexture('fruit')
    };
}