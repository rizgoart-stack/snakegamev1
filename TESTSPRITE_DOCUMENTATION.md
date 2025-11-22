# 🧪 TestSprite Testing Framework - Snake Game

## Overview

TestSprite is a comprehensive testing framework specifically designed for HTML5 Canvas-based games. It provides automated testing capabilities for sprite rendering, game mechanics, performance monitoring, and edge case validation.

## 🚀 Quick Start

1. **Open the test version**: Open `test.html` in your browser
2. **Run tests**: Use the control panel buttons to run different test categories
3. **View results**: Check the TestSprite panel for detailed test results
4. **Export reports**: Download comprehensive test reports as JSON files

## 📋 Test Categories

### 🎨 Sprite Rendering Tests
- **Canvas Context Validation**: Ensures canvas context is properly initialized
- **Snake Drawing**: Tests snake segment rendering with correct colors and positions
- **Food Rendering**: Validates food item drawing with proper colors and shapes
- **Score Display**: Tests score text rendering and positioning
- **Canvas Clear**: Ensures proper canvas clearing between frames

### 🎮 Game Mechanics Tests
- **Snake Movement**: Tests directional movement and position updates
- **Food Collision Detection**: Validates food consumption mechanics
- **Snake Growth**: Tests snake length increase after eating food
- **Boundary Collision**: Validates wall collision detection
- **Self Collision**: Tests snake collision with itself
- **Score Updates**: Validates score increment logic

### ⚡ Performance Tests
- **60 FPS Target**: Ensures game maintains smooth frame rates
- **Memory Usage**: Monitors for memory leaks during gameplay
- **Input Responsiveness**: Tests input handling speed
- **Boundary Conditions**: Tests edge cases at game boundaries
- **Food Generation**: Validates random food placement
- **Game State Transitions**: Tests pause/resume functionality

### 👤 User Experience Tests
- **Control Responsiveness**: Tests keyboard input handling
- **Pause Functionality**: Validates game pause/resume mechanics
- **Game Over Handling**: Tests game over conditions and UI
- **Reset Functionality**: Validates game reset mechanics
- **Speed Controls**: Tests different game speed settings

### 🔍 Edge Case Tests
- **Empty Snake Array**: Tests handling of empty snake state
- **Maximum Snake Length**: Tests performance with very long snakes
- **Rapid Direction Changes**: Validates input handling under stress
- **Simultaneous Key Presses**: Tests multiple key handling
- **Canvas Edge Cases**: Tests rendering at canvas boundaries
- **Invalid Game States**: Tests error handling for corrupted states

## 🎯 Advanced Features

### Performance Benchmark
The framework includes a comprehensive performance benchmark that measures:
- **FPS Performance**: Average frames per second over multiple runs
- **Memory Usage**: Memory consumption during gameplay
- **Response Times**: Input handling latency
- **Overall Performance**: Combined performance score

### Test Automation
- **Categorized Testing**: Run tests by category (performance, sprite, game-logic, edge-case)
- **Batch Execution**: Run all tests with a single click
- **Real-time Results**: Live test execution and result reporting
- **Export Capabilities**: Download detailed test reports

### Integration Features
- **Global Game Access**: Automatic detection and integration with `window.snakeGame`
- **Keyboard Shortcuts**: Ctrl+Shift+T to toggle test panel visibility
- **Visual Test Panel**: Interactive UI for test control and result display
- **Console Logging**: Detailed logging for debugging and analysis

## 📊 Test Results Format

Test results are provided in a structured JSON format:

```json
{
  "testResults": {
    "totalTests": 25,
    "passed": 23,
    "failed": 2,
    "skipped": 0,
    "duration": 1250,
    "categories": {
      "performance": { "passed": 5, "failed": 1 },
      "sprite": { "passed": 8, "failed": 0 },
      "game-logic": { "passed": 7, "failed": 1 },
      "edge-case": { "passed": 3, "failed": 0 }
    }
  },
  "timestamp": "2024-01-15T10:30:00.000Z",
  "gameVersion": "1.0.0",
  "browserInfo": "Chrome/120.0.0.0",
  "platform": "Win32"
}
```

## 🔧 Custom Test Creation

### Adding Custom Tests

```javascript
// In your test runner or test suite
this.testSprite.addTest('Custom Test Name', () => {
    // Test implementation
    if (someCondition) {
        throw new Error('Test failed');
    }
    // Test passes if no error is thrown
}, 'category-name');
```

### Creating Test Suites

```javascript
class CustomTestSuite {
    constructor(game, testSprite) {
        this.game = game;
        this.testSprite = testSprite;
    }
    
    addCustomTests() {
        this.testSprite.addTest('My Custom Test', () => {
            // Test logic here
        }, 'custom-category');
    }
}
```

## 🎮 Game Integration

### Exposing Game Instance
Ensure your game exposes a global instance:

```javascript
// In your game script
window.snakeGame = new SnakeGame();
```

### Test Framework Initialization
The framework automatically initializes when the page loads:

```javascript
window.addEventListener('load', async () => {
    const tester = new SnakeGameTester();
    await tester.initialize();
    window.snakeGameTester = tester;
});
```

## 📈 Performance Benchmarks

### Target Performance Metrics
- **FPS**: 60 FPS target (minimum 30 FPS acceptable)
- **Memory Usage**: < 1MB increase during gameplay
- **Response Time**: < 16ms for input handling
- **Frame Time**: < 20ms average for smooth gameplay

### Benchmark Results Interpretation
- ✅ **Excellent**: All metrics within optimal ranges
- ⚠️ **Good**: Most metrics acceptable, minor improvements needed
- ❌ **Poor**: Significant performance issues requiring attention

## 🐛 Troubleshooting

### Common Issues

1. **Tests Not Running**
   - Ensure game is fully loaded before running tests
   - Check browser console for error messages
   - Verify `window.snakeGame` is properly exposed

2. **Performance Tests Failing**
   - Close other browser tabs and applications
   - Run tests in a clean browser session
   - Check for browser extensions causing interference

3. **Canvas Tests Failing**
   - Ensure canvas element is properly sized
   - Check for CSS styles affecting canvas rendering
   - Verify canvas context is properly initialized

### Debug Mode
Enable debug logging by setting:
```javascript
window.TestSpriteDebug = true;
```

## 🔗 Browser Compatibility

TestSprite is compatible with modern browsers:
- ✅ Chrome 80+
- ✅ Firefox 75+
- ✅ Safari 13+
- ✅ Edge 80+

## 📚 API Reference

### TestSprite Class Methods

#### `addTest(name, testFunction, category)`
Add a new test to the framework.

#### `runAllTests()`
Execute all registered tests.

#### `runTestsByCategory(category)`
Run tests for a specific category.

#### `generateReport()`
Generate comprehensive test results.

#### `show()` / `hide()`
Control test panel visibility.

### SnakeGameTester Class Methods

#### `initialize()`
Initialize the test environment.

#### `runPerformanceBenchmark()`
Run comprehensive performance benchmarks.

#### `exportResults()`
Export test results as JSON file.

## 🤝 Contributing

To extend the TestSprite framework:

1. **Add New Test Categories**: Extend the test suite classes
2. **Create Custom Assertions**: Add specialized validation methods
3. **Improve Performance Metrics**: Enhance benchmark measurements
4. **Add Browser Support**: Test and fix compatibility issues

## 📄 License

This TestSprite implementation is part of the Snake Game project and follows the same licensing terms.

---

**Happy Testing!** 🎉

For questions or issues, check the browser console for detailed error messages and test execution logs.