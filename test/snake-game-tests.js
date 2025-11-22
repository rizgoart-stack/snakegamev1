/**
 * Comprehensive Test Suite for Snake Game
 * Specific test cases for game mechanics, performance, and user experience
 */

class SnakeGameTestSuite {
    constructor(gameInstance, testSprite) {
        this.game = gameInstance;
        this.testSprite = testSprite;
        this.canvas = gameInstance.canvas;
        this.ctx = gameInstance.ctx;
    }

    /**
     * Run all snake game specific tests
     */
    async runAllTests() {
        console.log('🐍 Running Snake Game Test Suite...');
        
        this.addSpriteRenderingTests();
        this.addGameMechanicsTests();
        this.addPerformanceTests();
        this.addUserExperienceTests();
        this.addEdgeCaseTests();
        
        await this.testSprite.runAllTests();
        
        console.log('✅ Snake Game Test Suite Complete!');
    }

    /**
     * Add sprite rendering tests
     */
    addSpriteRenderingTests() {
        // Snake head rendering test
        this.testSprite.addTest('Snake Head Sprite - Detailed Rendering', () => {
            const head = { x: 10, y: 10 };
            this.game.snake = [head];
            
            // Track canvas operations
            const operations = [];
            const originalFillRect = this.ctx.fillRect;
            const originalArc = this.ctx.arc;
            
            this.ctx.fillRect = function(...args) {
                operations.push({ type: 'fillRect', args });
                return originalFillRect.apply(this, args);
            };
            
            this.ctx.arc = function(...args) {
                operations.push({ type: 'arc', args });
                return originalArc.apply(this, args);
            };
            
            this.game.drawGame();
            
            // Restore original methods
            this.ctx.fillRect = originalFillRect;
            this.ctx.arc = originalArc;
            
            // Check for expected operations
            const headOperations = operations.filter(op => 
                op.type === 'fillRect' && 
                op.args[0] === head.x * this.game.gridSize && 
                op.args[1] === head.y * this.game.gridSize
            );
            
            if (headOperations.length === 0) {
                throw new Error('Snake head not rendered correctly');
            }
        }, 'sprite-rendering');

        // Food sprite rendering test
        this.testSprite.addTest('Food Sprite - Circular Rendering', () => {
            this.game.food = { x: 5, y: 5 };
            
            const operations = [];
            const originalArc = this.ctx.arc;
            
            this.ctx.arc = function(x, y, radius, startAngle, endAngle) {
                operations.push({ x, y, radius, startAngle, endAngle });
                return originalArc.apply(this, arguments);
            };
            
            this.game.drawGame();
            
            this.ctx.arc = originalArc;
            
            const foodArc = operations.find(op => 
                op.radius === this.game.gridSize / 2 - 2 &&
                op.startAngle === 0 &&
                op.endAngle === 2 * Math.PI
            );
            
            if (!foodArc) {
                throw new Error('Food sprite not rendered as circle');
            }
        }, 'sprite-rendering');

        // Grid consistency test
        this.testSprite.addTest('Grid System - Pixel Perfect Alignment', () => {
            const gridSize = this.game.gridSize;
            const tileCount = this.game.tileCount;
            const canvasSize = this.canvas.width;
            
            if (gridSize * tileCount !== canvasSize) {
                throw new Error(`Grid misalignment: ${gridSize} * ${tileCount} ≠ ${canvasSize}`);
            }
            
            // Test that all grid positions are integers
            for (let x = 0; x < tileCount; x++) {
                for (let y = 0; y < tileCount; y++) {
                    const pixelX = x * gridSize;
                    const pixelY = y * gridSize;
                    
                    if (pixelX !== Math.floor(pixelX) || pixelY !== Math.floor(pixelY)) {
                        throw new Error(`Grid position (${x}, ${y}) produces non-integer pixel coordinates`);
                    }
                }
            }
        }, 'sprite-rendering');
    }

    /**
     * Add game mechanics tests
     */
    addGameMechanicsTests() {
        // Snake movement accuracy
        this.testSprite.addTest('Snake Movement - Direction Accuracy', () => {
            const testCases = [
                { dx: 1, dy: 0, expected: { x: 11, y: 10 } },  // Right
                { dx: -1, dy: 0, expected: { x: 9, y: 10 } },  // Left
                { dx: 0, dy: 1, expected: { x: 10, y: 11 } },  // Down
                { dx: 0, dy: -1, expected: { x: 10, y: 9 } }   // Up
            ];
            
            testCases.forEach((testCase, index) => {
                this.game.snake = [{ x: 10, y: 10 }];
                this.game.dx = testCase.dx;
                this.game.dy = testCase.dy;
                
                this.game.moveSnake();
                
                const head = this.game.snake[0];
                if (head.x !== testCase.expected.x || head.y !== testCase.expected.y) {
                    throw new Error(`Movement test ${index + 1} failed: expected (${testCase.expected.x}, ${testCase.expected.y}), got (${head.x}, ${head.y})`);
                }
            });
        }, 'game-mechanics');

        // Collision detection accuracy
        this.testSprite.addTest('Collision Detection - Wall Boundaries', () => {
            const boundaryTests = [
                { x: -1, y: 10, shouldCollide: true },   // Left wall
                { x: 20, y: 10, shouldCollide: true },   // Right wall
                { x: 10, y: -1, shouldCollide: true },   // Top wall
                { x: 10, y: 20, shouldCollide: true },   // Bottom wall
                { x: 0, y: 10, shouldCollide: false },   // Left edge (valid)
                { x: 19, y: 10, shouldCollide: false },  // Right edge (valid)
                { x: 10, y: 0, shouldCollide: false },   // Top edge (valid)
                { x: 10, y: 19, shouldCollide: false }   // Bottom edge (valid)
            ];
            
            boundaryTests.forEach((test, index) => {
                this.game.snake = [{ x: test.x, y: test.y }];
                const collision = this.game.checkCollision();
                
                if (collision !== test.shouldCollide) {
                    throw new Error(`Boundary test ${index + 1} failed at (${test.x}, ${test.y})`);
                }
            });
        }, 'game-mechanics');

        // Self collision test
        this.testSprite.addTest('Self Collision - Complex Snake', () => {
            this.game.snake = [
                { x: 10, y: 10 },  // Head
                { x: 9, y: 10 },   // Body
                { x: 8, y: 10 },   // Body
                { x: 8, y: 9 },    // Body
                { x: 8, y: 8 },    // Body
                { x: 9, y: 8 },    // Body
                { x: 10, y: 8 }    // Tail - will be head after movement
            ];
            
            this.game.dx = 0;
            this.game.dy = -1; // Move up
            
            this.game.moveSnake();
            const collision = this.game.checkCollision();
            
            if (!collision) {
                throw new Error('Self collision not detected with complex snake shape');
            }
        }, 'game-mechanics');

        // Food generation constraints
        this.testSprite.addTest('Food Generation - Avoids Snake Body', () => {
            this.game.snake = [
                { x: 5, y: 5 },
                { x: 6, y: 5 },
                { x: 7, y: 5 },
                { x: 8, y: 5 },
                { x: 9, y: 5 }
            ];
            
            // Generate food multiple times
            for (let i = 0; i < 20; i++) {
                this.game.generateFood();
                
                const foodOnSnake = this.game.snake.some(segment => 
                    segment.x === this.game.food.x && segment.y === this.game.food.y
                );
                
                if (foodOnSnake) {
                    throw new Error(`Food generated on snake body at (${this.game.food.x}, ${this.game.food.y})`);
                }
            }
        }, 'game-mechanics');
    }

    /**
     * Add performance tests
     */
    addPerformanceTests() {
        // Frame rate consistency
        this.testSprite.addTest('Frame Rate - Consistent 60 FPS', () => {
            return new Promise((resolve, reject) => {
                const frameTimestamps = [];
                const targetFrameCount = 120; // 2 seconds at 60 FPS
                
                const measureFrame = (timestamp) => {
                    frameTimestamps.push(timestamp);
                    
                    if (frameTimestamps.length < targetFrameCount) {
                        this.game.drawGame();
                        requestAnimationFrame(measureFrame);
                    } else {
                        // Calculate frame rates
                        const frameRates = [];
                        for (let i = 1; i < frameTimestamps.length; i++) {
                            const frameTime = frameTimestamps[i] - frameTimestamps[i - 1];
                            const fps = 1000 / frameTime;
                            frameRates.push(fps);
                        }
                        
                        const avgFPS = frameRates.reduce((a, b) => a + b, 0) / frameRates.length;
                        const minFPS = Math.min(...frameRates);
                        
                        if (avgFPS < 50 || minFPS < 30) {
                            reject(new Error(`Inconsistent frame rate: avg ${avgFPS.toFixed(2)} FPS, min ${minFPS.toFixed(2)} FPS`));
                        } else {
                            resolve();
                        }
                    }
                };
                
                requestAnimationFrame(measureFrame);
            });
        }, 'performance');

        // Memory leak detection
        this.testSprite.addTest('Memory Management - No Leaks During Gameplay', () => {
            if (!performance.memory) {
                console.warn('Memory API not available, skipping memory test');
                return;
            }
            
            const initialMemory = performance.memory.usedJSHeapSize;
            const measurements = [];
            
            // Simulate extended gameplay
            for (let i = 0; i < 200; i++) {
                this.game.moveSnake();
                this.game.drawGame();
                
                if (i % 20 === 0) {
                    measurements.push(performance.memory.usedJSHeapSize);
                }
            }
            
            const finalMemory = performance.memory.usedJSHeapSize;
            const memoryIncrease = finalMemory - initialMemory;
            
            // Check for linear memory growth (indicating potential leak)
            const memoryGrowth = measurements.map((m, i) => 
                i > 0 ? m - measurements[i - 1] : 0
            ).slice(1);
            
            const avgGrowth = memoryGrowth.reduce((a, b) => a + b, 0) / memoryGrowth.length;
            
            if (memoryIncrease > 10 * 1024 * 1024 || avgGrowth > 0) { // 10MB threshold
                throw new Error(`Memory leak detected: ${(memoryIncrease / 1024 / 1024).toFixed(2)} MB increase`);
            }
        }, 'performance');

        // Input responsiveness
        this.testSprite.addTest('Input Response - Immediate Reaction', () => {
            const responseTimes = [];
            
            // Test multiple input scenarios
            const testInputs = [
                { keyCode: 37, name: 'Left' },
                { keyCode: 38, name: 'Up' },
                { keyCode: 39, name: 'Right' },
                { keyCode: 40, name: 'Down' },
                { keyCode: 32, name: 'Space' }
            ];
            
            testInputs.forEach(input => {
                const startTime = performance.now();
                
                const event = new KeyboardEvent('keydown', { keyCode: input.keyCode });
                document.dispatchEvent(event);
                
                const endTime = performance.now();
                responseTimes.push(endTime - startTime);
            });
            
            const avgResponseTime = responseTimes.reduce((a, b) => a + b, 0) / responseTimes.length;
            const maxResponseTime = Math.max(...responseTimes);
            
            if (avgResponseTime > 5 || maxResponseTime > 10) {
                throw new Error(`Slow input response: avg ${avgResponseTime.toFixed(2)}ms, max ${maxResponseTime.toFixed(2)}ms`);
            }
        }, 'performance');
    }

    /**
     * Add user experience tests
     */
    addUserExperienceTests() {
        // Button functionality
        this.testSprite.addTest('UI Controls - Button Responsiveness', () => {
            const buttons = ['startBtn', 'pauseBtn', 'resetBtn'];
            
            buttons.forEach(buttonId => {
                const button = document.getElementById(buttonId);
                if (!button) {
                    throw new Error(`Button ${buttonId} not found`);
                }
                
                if (button.disabled) {
                    throw new Error(`Button ${buttonId} should not be disabled initially`);
                }
                
                // Test click event
                const clickEvent = new Event('click');
                button.dispatchEvent(clickEvent);
            });
        }, 'user-experience');

        // Score display accuracy
        this.testSprite.addTest('Score Display - Real-time Updates', () => {
            const testScores = [0, 10, 50, 100, 999];
            
            testScores.forEach(score => {
                this.game.score = score;
                this.game.updateScore();
                
                const displayedScore = document.getElementById('score').textContent;
                if (displayedScore !== score.toString()) {
                    throw new Error(`Score display mismatch: expected ${score}, got ${displayedScore}`);
                }
            });
        }, 'user-experience');

        // Game state indicators
        this.testSprite.addTest('Game State - Visual Feedback', () => {
            // Test pause state
            this.game.startGame();
            this.game.togglePause();
            
            const pauseButton = document.getElementById('pauseBtn');
            if (pauseButton.textContent !== 'Resume') {
                throw new Error('Pause button text not updated correctly');
            }
            
            // Test game over state
            this.game.gameOver();
            const modal = document.getElementById('gameOverModal');
            if (modal.style.display !== 'block') {
                throw new Error('Game over modal not displayed');
            }
        }, 'user-experience');

        // Keyboard controls
        this.testSprite.addTest('Keyboard Controls - All Directions', () => {
            this.game.resetGame();
            this.game.startGame();
            
            const directions = [
                { keyCode: 37, dx: -1, dy: 0, name: 'Left' },
                { keyCode: 38, dx: 0, dy: -1, name: 'Up' },
                { keyCode: 39, dx: 1, dy: 0, name: 'Right' },
                { keyCode: 40, dx: 0, dy: 1, name: 'Down' }
            ];
            
            directions.forEach(direction => {
                // Reset to neutral
                this.game.dx = 0;
                this.game.dy = 0;
                
                const event = new KeyboardEvent('keydown', { keyCode: direction.keyCode });
                document.dispatchEvent(event);
                
                if (this.game.dx !== direction.dx || this.game.dy !== direction.dy) {
                    throw new Error(`${direction.name} key not working correctly`);
                }
            });
        }, 'user-experience');
    }

    /**
     * Add edge case tests
     */
    addEdgeCaseTests() {
        // Maximum snake length
        this.testSprite.addTest('Edge Case - Maximum Snake Length', () => {
            // Create a very long snake
            this.game.snake = [];
            for (let i = 0; i < 50; i++) {
                this.game.snake.push({ x: i, y: 10 });
            }
            
            // Should still be able to move and draw
            this.game.moveSnake();
            this.game.drawGame();
            
            if (this.game.snake.length !== 50) {
                throw new Error('Snake length changed unexpectedly');
            }
        }, 'edge-cases');

        // Rapid direction changes
        this.testSprite.addTest('Edge Case - Rapid Direction Changes', () => {
            this.game.snake = [{ x: 10, y: 10 }];
            this.game.startGame();
            
            // Rapidly change directions
            const directions = [37, 38, 39, 40, 37, 39, 38, 40]; // Left, Up, Right, Down, etc.
            
            directions.forEach(keyCode => {
                const event = new KeyboardEvent('keydown', { keyCode });
                document.dispatchEvent(event);
            });
            
            // Should not crash or behave unexpectedly
            this.game.moveSnake();
            this.game.drawGame();
        }, 'edge-cases');

        // Multiple food consumptions
        this.testSprite.addTest('Edge Case - Multiple Food Consumption', () => {
            this.game.snake = [{ x: 5, y: 5 }];
            this.game.score = 0;
            const initialLength = this.game.snake.length;
            
            // Eat multiple food items
            for (let i = 0; i < 5; i++) {
                this.game.food = { x: 5, y: 5 }; // Place food at snake head
                this.game.checkFoodCollision();
                this.game.generateFood(); // Generate new food
            }
            
            if (this.game.score !== 50) {
                throw new Error(`Score not updated correctly after multiple food consumption: ${this.game.score}`);
            }
            
            if (this.game.snake.length !== initialLength + 5) {
                throw new Error(`Snake not growing correctly after multiple food consumption: ${this.game.snake.length}`);
            }
        }, 'edge-cases');

        // Game state transitions
        this.testSprite.addTest('Edge Case - Rapid State Changes', () => {
            // Rapid start/stop cycles
            for (let i = 0; i < 10; i++) {
                this.game.startGame();
                this.game.togglePause();
                this.game.togglePause();
                this.game.resetGame();
            }
            
            // Should end in reset state
            if (this.game.gameRunning || this.game.gamePaused) {
                throw new Error('Game not in correct state after rapid transitions');
            }
        }, 'edge-cases');

        // Canvas boundary rendering
        this.testSprite.addTest('Edge Case - Canvas Boundary Rendering', () => {
            const boundaryPositions = [
                { x: 0, y: 0 },      // Top-left corner
                { x: 19, y: 0 },     // Top-right corner
                { x: 0, y: 19 },     // Bottom-left corner
                { x: 19, y: 19 }     // Bottom-right corner
            ];
            
            boundaryPositions.forEach(pos => {
                this.game.snake = [pos];
                this.game.food = { x: 19 - pos.x, y: 19 - pos.y };
                
                // Should render without errors
                this.game.drawGame();
            });
        }, 'edge-cases');
    }
}

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = SnakeGameTestSuite;
}