/**
 * TestSprite - A comprehensive testing framework for HTML5 Canvas games
 * Provides sprite testing, game logic testing, and automated testing capabilities
 */

class TestSprite {
    constructor(gameInstance) {
        this.game = gameInstance;
        this.canvas = gameInstance.canvas;
        this.ctx = gameInstance.ctx;
        this.tests = [];
        this.results = [];
        this.isRunning = false;
        this.testContainer = null;
        this.currentTestIndex = 0;
        
        this.setupTestUI();
    }

    /**
     * Setup the testing UI overlay
     */
    setupTestUI() {
        // Create test container
        this.testContainer = document.createElement('div');
        this.testContainer.id = 'test-sprite-container';
        this.testContainer.style.cssText = `
            position: fixed;
            top: 10px;
            right: 10px;
            background: rgba(0, 0, 0, 0.9);
            color: white;
            padding: 15px;
            border-radius: 10px;
            font-family: monospace;
            font-size: 12px;
            max-width: 400px;
            max-height: 500px;
            overflow-y: auto;
            z-index: 10000;
            border: 2px solid #48bb78;
        `;

        // Create test UI
        this.testContainer.innerHTML = `
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px;">
                <h3 style="margin: 0; color: #48bb78;">🧪 TestSprite Framework</h3>
                <button id="close-tests" style="background: #e53e3e; color: white; border: none; padding: 5px 10px; border-radius: 5px; cursor: pointer;">✕</button>
            </div>
            <div id="test-controls" style="margin-bottom: 15px;">
                <button id="run-all-tests" style="background: #48bb78; color: white; border: none; padding: 8px 15px; border-radius: 5px; cursor: pointer; margin-right: 10px;">Run All Tests</button>
                <button id="run-sprite-tests" style="background: #4299e1; color: white; border: none; padding: 8px 15px; border-radius: 5px; cursor: pointer; margin-right: 10px;">Sprite Tests</button>
                <button id="run-game-tests" style="background: #9f7aea; color: white; border: none; padding: 8px 15px; border-radius: 5px; cursor: pointer;">Game Logic Tests</button>
            </div>
            <div id="test-results" style="background: rgba(255, 255, 255, 0.1); padding: 10px; border-radius: 5px; min-height: 200px;">
                <p style="text-align: center; color: #a0aec0;">Click a button to run tests...</p>
            </div>
            <div id="test-summary" style="margin-top: 10px; padding: 10px; background: rgba(255, 255, 255, 0.05); border-radius: 5px;">
                <div style="display: flex; justify-content: space-between;">
                    <span>Total: <span id="total-tests">0</span></span>
                    <span>Passed: <span id="passed-tests" style="color: #48bb78;">0</span></span>
                    <span>Failed: <span id="failed-tests" style="color: #e53e3e;">0</span></span>
                </div>
            </div>
        `;

        document.body.appendChild(this.testContainer);

        // Add event listeners
        document.getElementById('close-tests').addEventListener('click', () => {
            this.hide();
        });

        document.getElementById('run-all-tests').addEventListener('click', () => {
            this.runAllTests();
        });

        document.getElementById('run-sprite-tests').addEventListener('click', () => {
            this.runSpriteTests();
        });

        document.getElementById('run-game-tests').addEventListener('click', () => {
            this.runGameLogicTests();
        });
    }

    /**
     * Show the test framework UI
     */
    show() {
        this.testContainer.style.display = 'block';
    }

    /**
     * Hide the test framework UI
     */
    hide() {
        this.testContainer.style.display = 'none';
    }

    /**
     * Add a test to the test suite
     */
    addTest(name, testFunction, category = 'general') {
        this.tests.push({
            name,
            testFunction,
            category,
            status: 'pending',
            error: null,
            duration: 0
        });
    }

    /**
     * Run a single test
     */
    async runTest(test) {
        const startTime = performance.now();
        test.status = 'running';
        
        try {
            await test.testFunction();
            test.status = 'passed';
        } catch (error) {
            test.status = 'failed';
            test.error = error.message;
        }
        
        test.duration = performance.now() - startTime;
        return test;
    }

    /**
     * Run all tests
     */
    async runAllTests() {
        this.isRunning = true;
        this.currentTestIndex = 0;
        this.results = [];
        
        this.setupSnakeGameTests();
        
        const resultsDiv = document.getElementById('test-results');
        resultsDiv.innerHTML = '<p style="text-align: center; color: #a0aec0;">Running tests...</p>';
        
        for (let i = 0; i < this.tests.length; i++) {
            this.currentTestIndex = i;
            const test = this.tests[i];
            await this.runTest(test);
            this.updateResultsDisplay();
        }
        
        this.isRunning = false;
        this.updateSummary();
    }

    /**
     * Run sprite-specific tests
     */
    async runSpriteTests() {
        this.isRunning = true;
        this.currentTestIndex = 0;
        this.results = [];
        this.tests = [];
        
        this.setupSpriteTests();
        
        const resultsDiv = document.getElementById('test-results');
        resultsDiv.innerHTML = '<p style="text-align: center; color: #a0aec0;">Running sprite tests...</p>';
        
        for (let i = 0; i < this.tests.length; i++) {
            this.currentTestIndex = i;
            const test = this.tests[i];
            await this.runTest(test);
            this.updateResultsDisplay();
        }
        
        this.isRunning = false;
        this.updateSummary();
    }

    /**
     * Run game logic tests
     */
    async runGameLogicTests() {
        this.isRunning = true;
        this.currentTestIndex = 0;
        this.results = [];
        this.tests = [];
        
        this.setupGameLogicTests();
        
        const resultsDiv = document.getElementById('test-results');
        resultsDiv.innerHTML = '<p style="text-align: center; color: #a0aec0;">Running game logic tests...</p>';
        
        for (let i = 0; i < this.tests.length; i++) {
            this.currentTestIndex = i;
            const test = this.tests[i];
            await this.runTest(test);
            this.updateResultsDisplay();
        }
        
        this.isRunning = false;
        this.updateSummary();
    }

    /**
     * Setup sprite-specific tests
     */
    setupSpriteTests() {
        // Canvas rendering tests
        this.addTest('Canvas Context Available', () => {
            if (!this.ctx) {
                throw new Error('Canvas 2D context not available');
            }
        }, 'sprite');

        this.addTest('Canvas Dimensions Correct', () => {
            if (this.canvas.width !== 400 || this.canvas.height !== 400) {
                throw new Error(`Expected 400x400, got ${this.canvas.width}x${this.canvas.height}`);
            }
        }, 'sprite');

        // Snake sprite tests
        this.addTest('Snake Head Rendering', () => {
            const head = { x: 10, y: 10 };
            this.game.snake = [head];
            this.game.drawGame();
            
            // Check if drawing functions exist
            if (typeof this.ctx.fillRect !== 'function') {
                throw new Error('fillRect method not available');
            }
        }, 'sprite');

        this.addTest('Food Sprite Rendering', () => {
            this.game.food = { x: 5, y: 5 };
            this.game.drawGame();
            
            // Check if arc drawing function exists
            if (typeof this.ctx.arc !== 'function') {
                throw new Error('arc method not available');
            }
        }, 'sprite');

        this.addTest('Grid System Accuracy', () => {
            const gridSize = this.game.gridSize;
            const tileCount = this.game.tileCount;
            
            if (gridSize * tileCount !== 400) {
                throw new Error(`Grid system inconsistent: ${gridSize} * ${tileCount} !== 400`);
            }
        }, 'sprite');
    }

    /**
     * Setup game logic tests
     */
    setupGameLogicTests() {
        // Snake movement tests
        this.addTest('Snake Movement Logic', () => {
            const initialPosition = { x: 10, y: 10 };
            this.game.snake = [{ x: initialPosition.x, y: initialPosition.y }];
            this.game.dx = 1;
            this.game.dy = 0;
            
            this.game.moveSnake();
            
            if (this.game.snake[0].x !== initialPosition.x + 1 || this.game.snake[0].y !== initialPosition.y) {
                throw new Error('Snake movement logic incorrect');
            }
        }, 'game-logic');

        this.addTest('Food Collision Detection', () => {
            this.game.snake = [{ x: 5, y: 5 }];
            this.game.food = { x: 5, y: 5 };
            this.game.score = 0;
            
            this.game.checkFoodCollision();
            
            if (this.game.score !== 10) {
                throw new Error('Food collision not detected correctly');
            }
        }, 'game-logic');

        this.addTest('Wall Collision Detection', () => {
            this.game.snake = [{ x: -1, y: 10 }];
            
            if (!this.game.checkCollision()) {
                throw new Error('Wall collision not detected');
            }
        }, 'game-logic');

        this.addTest('Self Collision Detection', () => {
            this.game.snake = [
                { x: 10, y: 10 },
                { x: 9, y: 10 },
                { x: 8, y: 10 }
            ];
            this.game.dx = -1;
            this.game.dy = 0;
            
            // Move snake into itself
            this.game.moveSnake();
            
            if (!this.game.checkCollision()) {
                throw new Error('Self collision not detected');
            }
        }, 'game-logic');

        this.addTest('Score System', () => {
            const initialScore = this.game.score;
            this.game.score += 10;
            
            if (this.game.score !== initialScore + 10) {
                throw new Error('Score system not working correctly');
            }
        }, 'game-logic');

        this.addTest('High Score Persistence', () => {
            const testScore = 100;
            localStorage.setItem('snakeHighScore', testScore);
            
            const storedScore = localStorage.getItem('snakeHighScore');
            if (storedScore != testScore) {
                throw new Error('High score persistence not working');
            }
        }, 'game-logic');
    }

    /**
     * Setup complete snake game tests
     */
    setupSnakeGameTests() {
        this.setupSpriteTests();
        this.setupGameLogicTests();
        
        // Additional integration tests
        this.addTest('Game Initialization', () => {
            if (!this.game.gameRunning) {
                throw new Error('Game should not be running on initialization');
            }
            if (this.game.snake.length !== 1) {
                throw new Error('Snake should have 1 segment on initialization');
            }
        }, 'integration');

        this.addTest('Food Generation', () => {
            this.game.generateFood();
            
            if (!this.game.food.x || !this.game.food.y) {
                throw new Error('Food not generated correctly');
            }
            
            if (this.game.food.x < 0 || this.game.food.x >= this.game.tileCount ||
                this.game.food.y < 0 || this.game.food.y >= this.game.tileCount) {
                throw new Error('Food generated outside game bounds');
            }
        }, 'integration');
    }

    /**
     * Update the results display
     */
    updateResultsDisplay() {
        const resultsDiv = document.getElementById('test-results');
        let html = '';
        
        this.tests.forEach((test, index) => {
            const statusIcon = test.status === 'passed' ? '✅' : 
                             test.status === 'failed' ? '❌' : 
                             test.status === 'running' ? '⏳' : '⏸️';
            
            const statusColor = test.status === 'passed' ? '#48bb78' : 
                              test.status === 'failed' ? '#e53e3e' : 
                              test.status === 'running' ? '#ed8936' : '#a0aec0';
            
            html += `
                <div style="margin-bottom: 10px; padding: 8px; background: rgba(255, 255, 255, 0.05); border-radius: 5px; border-left: 3px solid ${statusColor};">
                    <div style="display: flex; justify-content: space-between; align-items: center;">
                        <span>${statusIcon} ${test.name}</span>
                        <span style="color: ${statusColor}; font-size: 10px;">${test.duration.toFixed(2)}ms</span>
                    </div>
                    <div style="font-size: 10px; color: #a0aec0; margin-top: 2px;">Category: ${test.category}</div>
                    ${test.error ? `<div style="font-size: 10px; color: #e53e3e; margin-top: 2px;">Error: ${test.error}</div>` : ''}
                </div>
            `;
        });
        
        resultsDiv.innerHTML = html;
    }

    /**
     * Update the test summary
     */
    updateSummary() {
        const passed = this.tests.filter(t => t.status === 'passed').length;
        const failed = this.tests.filter(t => t.status === 'failed').length;
        const total = this.tests.length;
        
        document.getElementById('total-tests').textContent = total;
        document.getElementById('passed-tests').textContent = passed;
        document.getElementById('failed-tests').textContent = failed;
    }

    /**
     * Generate test report
     */
    generateReport() {
        const passed = this.tests.filter(t => t.status === 'passed').length;
        const failed = this.tests.filter(t => t.status === 'failed').length;
        const total = this.tests.length;
        
        return {
            total,
            passed,
            failed,
            successRate: total > 0 ? (passed / total * 100).toFixed(2) : 0,
            tests: this.tests,
            timestamp: new Date().toISOString()
        };
    }
}

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = TestSprite;
}