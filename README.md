# Snake Game

A classic Snake game built with HTML5 Canvas, CSS3, and vanilla JavaScript.

## Features

- 🎮 Classic snake gameplay
- 🎯 Score tracking with high score persistence
- ⏸️ Pause/resume functionality
- 📱 Responsive design for mobile devices
- 🎨 Modern UI with gradient backgrounds
- ⌨️ Keyboard controls (arrow keys and spacebar)
- 🔄 Game over screen with restart option
- 🧪 TestSprite Framework: Comprehensive testing suite for automated game testing

## How to Play

1. **Desktop**: Use arrow keys to control the snake
2. **Mobile**: Use on-screen buttons (if implemented)
3. **Controls**:
   - Arrow Keys: Move the snake
   - Spacebar: Pause/Resume game
   - Start Button: Begin the game
   - Reset Button: Reset to initial state

## Game Rules

- Eat the red food to grow and increase your score
- Avoid hitting walls or yourself
- The game speeds up as you progress
- Try to beat your high score!

## Running the Game

### Option 1: Direct File Opening
Simply open the `index.html` file in your web browser.

### Option 2: Local Web Server
If you want to run it through a local server:

1. **With Python** (if installed):
   ```bash
   python -m http.server 8000
   ```
   Then open `http://localhost:8000` in your browser.

2. **With Node.js** (if installed):
   ```bash
   node server.js
   ```
   Then open `http://localhost:8000` in your browser.

3. **With Live Server** (VS Code extension):
   - Install the "Live Server" extension in VS Code
   - Right-click on `index.html` or `test.html` and select "Open with Live Server"

### Testing Mode
- Double-click `test.html` to open the TestSprite testing framework

## 📁 Files Structure

```
snakegame/
├── index.html              # Main game file
├── test.html               # Test mode with TestSprite framework
├── style.css               # Game styles
├── script.js               # Game logic
├── server.js               # Simple Node.js server (optional)
├── README.md               # This file
├── TESTSPRITE_DOCUMENTATION.md  # Detailed testing documentation
└── test/                   # Testing framework files
    ├── TestSprite.js       # Core testing framework
    ├── test-runner.js      # Snake game test runner
    └── snake-game-tests.js # Comprehensive test suite
```

## 🧪 Testing with TestSprite

The Snake game includes a comprehensive testing framework called **TestSprite** that provides automated testing capabilities:

### 🚀 Quick Testing
1. Open `test.html` in your browser
2. Use the control panel to run different test categories
3. View detailed results in the TestSprite panel
4. Export comprehensive test reports

### 📋 Available Tests
- **🎨 Sprite Rendering**: Canvas drawing, colors, positioning
- **🎮 Game Mechanics**: Movement, collisions, scoring
- **⚡ Performance**: FPS, memory usage, response times
- **👤 User Experience**: Controls, pause/resume, game states
- **🔍 Edge Cases**: Boundary conditions, error handling

### 📊 Performance Benchmarking
Run comprehensive benchmarks to measure:
- Average FPS performance
- Memory usage patterns
- Input response times
- Overall game performance

For detailed testing documentation, see [TESTSPRITE_DOCUMENTATION.md](TESTSPRITE_DOCUMENTATION.md)

- Built with HTML5 Canvas for smooth game rendering
- CSS3 with modern features like gradients and backdrop filters
- Vanilla JavaScript with ES6+ features
- Local storage for high score persistence
- Responsive design that works on mobile devices

## Browser Compatibility

Works on all modern browsers that support:
- HTML5 Canvas
- ES6+ JavaScript
- CSS3 Flexbox and Grid

Enjoy playing the classic Snake game! 🐍