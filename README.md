3D Neon Snake Game

A simple 3D Snake game built with Three.js.
Prerequisites

You need a modern web browser (Chrome, Firefox, Edge).

Important: Because this project uses ES6 Modules (import/export), you cannot simply double-click index.html to run it. You must run a local web server.
How to Run
Option 1: VS Code (Easiest)

    Install the Live Server extension.
    Right-click on index.html.
    Select "Open with Live Server".

Option 2: Python

If you have Python installed:

# Python 3python -m http.server

 

Then open http://localhost:8000 in your browser. 
Option 3: Node.js 

If you have Node.js installed: 
bash
 
  
 
npx serve
 
 
 
Project Structure 

Ensure your folder looks exactly like this: 
text
 
  
 
/my-3d-snake-game
├── index.html
├── main.js
├── README.md
├── game/
│   └── game.js
├── systems/
│   ├── input.js
│   └── ui.js
└── assets/
    ├── textures.js
    ├── floor.jpg    <-- You must add these images
    ├── snake.jpg    <-- You must add these images
    └── fruit.jpg    <-- You must add these images
 
 
 
Controls 

     Arrow Keys or WASD: Change Direction.
     Spacebar: (Optional) Pause/Restart.
     

Troubleshooting 

Q: The screen is black / nothing happens.
A: Open the Developer Console (F12). If you see "CORS policy" or "404 Not Found", ensure you are running a local server (Live Server) and your file paths match the structure above. 

Q: Textures are missing / Objects look pink or black.
A: The game expects floor.jpg, snake.jpg, and fruit.jpg inside the assets folder. If you don't have images, you can comment out the texture loading in main.js and use solid colors in game.js instead. 

Q: The game doesn't start when I click Start.
A: Check the Console for JavaScript errors.