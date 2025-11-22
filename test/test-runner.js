/**
 * Test Runner for Snake Game
 * Integrates TestSprite framework with the Snake game
 */

// Import the comprehensive test suite
if (typeof SnakeGameTestSuite === 'undefined') {
    // Load the test suite if not already loaded
    const script = document.createElement('script');
    script.src = 'test/snake-game-tests.js';
    document.head.appendChild(script);
}

class SnakeGameTester {
    constructor() {
        this.testSprite = null;
        this.game = null;
        this.originalGame = null;
        this.testResults = [];
    }

    /**
     * Initialize the test environment
     */
    async initialize() {
        // Wait for the game to be ready
        await this.waitForGame();
        
        // Get the game instance
        this.game = window.snakeGame;
        if (!this.game) {
            console.error('Snake game instance not found');
            return false;
        }

        // Create TestSprite instance
        this.testSprite = new TestSprite(this.game);
        
        // Add custom tests for the Snake game
        this.addCustomTests();
        
        return true;
    }

    /**
     * Wait for the game to be ready
     */
    async waitForGame() {
        let attempts = 0;
        const maxAttempts = 50; // 5 seconds timeout
        
        while (!window.snakeGame && attempts < maxAttempts) {
            await new Promise(resolve => setTimeout(resolve, 100));
            attempts++;
        }
        
        if (!window.snakeGame) {
            throw new Error('Game failed to load within timeout period');
        }
    }

    /**
     * Add custom tests specific to the Snake game
     */
    addCustomTests() {
        // Create and run the comprehensive test suite
        const testSuite = new SnakeGameTestSuite(this.game, this.testSprite);
        testSuite.addSpriteRenderingTests();
        testSuite.addGameMechanicsTests();
        testSuite.addPerformanceTests();
        testSuite.addUserExperienceTests();
        testSuite.addEdgeCaseTests();

        // Additional custom tests for the test runner
        this.addAdditionalCustomTests();
    }

    /**
     * Add additional custom tests
     */
    addAdditionalCustomTests() {
        // Performance benchmark
        this.testSprite.addTest('Performance Benchmark - 1000 Frames', () => {
            return new Promise((resolve, reject) => {
                const startTime = performance.now();
                let frameCount = 0;
                
                const benchmark = () => {
                    frameCount++;
                    this.game.drawGame();
                    
                    if (frameCount >= 1000) {
                        const endTime = performance.now();
                        const totalTime = endTime - startTime;
                        const avgFrameTime = totalTime / frameCount;
                        
                        if (avgFrameTime > 20) { // 50 FPS equivalent
                            reject(new Error(`Average frame time too high: ${avgFrameTime.toFixed(2)}ms`));
                        } else {
                            resolve();
                        }
                    } else {
                        requestAnimationFrame(benchmark);
                    }
                };
                
                requestAnimationFrame(benchmark);
            });
        }, 'performance');

        // Memory stress test
        this.testSprite.addTest('Memory Stress Test - Rapid Game Cycles', () => {
            const initialMemory = performance.memory ? performance.memory.usedJSHeapSize : 0;
            
            // Rapid game cycles
            for (let i = 0; i < 200; i++) {
                this.game.startGame();
                this.game.resetGame();
                this.game.drawGame();
            }
            
            const finalMemory = performance.memory ? performance.memory.usedJSHeapSize : 0;
            const memoryIncrease = finalMemory - initialMemory;
            
            // Allow up to 10MB increase for stress test
            if (memoryIncrease > 10 * 1024 * 1024) {
                throw new Error(`Memory usage increased by ${(memoryIncrease / 1024 / 1024).toFixed(2)} MB during stress test`);
            }
        }, 'performance');

        // Input handling stress test
        this.testSprite.addTest('Input Handling - Rapid Key Presses', () => {
            const keyCodes = [37, 38, 39, 40]; // Arrow keys
            
            // Simulate rapid key presses
            for (let i = 0; i < 50; i++) {
                const randomKey = keyCodes[Math.floor(Math.random() * keyCodes.length)];
                const event = new KeyboardEvent('keydown', { keyCode: randomKey });
                document.dispatchEvent(event);
            }
            
            // Game should still be responsive
            this.game.drawGame();
        }, 'performance');
    }

    /**
     * Run performance benchmark

    /**
     * Run performance benchmark
     */
    async runPerformanceBenchmark() {
        console.log('🚀 Starting performance benchmark...');
        
        const results = {
            fps: [],
            memoryUsage: [],
            responseTimes: [],
            timestamp: new Date().toISOString()
        };

        // FPS benchmark
        console.log('📊 Measuring FPS...');
        for (let i = 0; i < 5; i++) {
            const fps = await this.measureFPS();
            results.fps.push(fps);
            console.log(`   FPS Run ${i + 1}: ${fps.toFixed(2)} FPS`);
        }

        // Memory usage benchmark
        if (performance.memory) {
            console.log('💾 Measuring memory usage...');
            for (let i = 0; i < 3; i++) {
                const memory = await this.measureMemoryUsage();
                results.memoryUsage.push(memory);
                console.log(`   Memory Run ${i + 1}: ${(memory / 1024 / 1024).toFixed(2)} MB`);
            }
        }

        // Response time benchmark
        console.log('⚡ Measuring response times...');
        for (let i = 0; i < 10; i++) {
            const responseTime = await this.measureResponseTime();
            results.responseTimes.push(responseTime);
            console.log(`   Response Run ${i + 1}: ${responseTime.toFixed(2)}ms`);
        }

        // Generate report
        const report = this.generateBenchmarkReport(results);
        console.log('📈 Benchmark Complete!');
        console.log(report);

        return results;
    }

    /**
     * Measure FPS
     */
    async measureFPS() {
        return new Promise((resolve) => {
            const startTime = performance.now();
            let frameCount = 0;
            
            const measureFrame = () => {
                frameCount++;
                this.game.drawGame();
                
                if (frameCount >= 60) {
                    const endTime = performance.now();
                    const fps = (frameCount / (endTime - startTime)) * 1000;
                    resolve(fps);
                } else {
                    requestAnimationFrame(measureFrame);
                }
            };
            
            requestAnimationFrame(measureFrame);
        });
    }

    /**
     * Measure memory usage
     */
    async measureMemoryUsage() {
        if (!performance.memory) {
            return 0;
        }

        const initialMemory = performance.memory.usedJSHeapSize;
        
        // Simulate game activity
        for (let i = 0; i < 50; i++) {
            this.game.moveSnake();
            this.game.drawGame();
        }
        
        const finalMemory = performance.memory.usedJSHeapSize;
        return finalMemory - initialMemory;
    }

    /**
     * Measure response time
     */
    async measureResponseTime() {
        return new Promise((resolve) => {
            const startTime = performance.now();
            
            // Simulate input
            const event = new KeyboardEvent('keydown', { keyCode: 37 }); // Left arrow
            document.dispatchEvent(event);
            
            const endTime = performance.now();
            resolve(endTime - startTime);
        });
    }

    /**
     * Generate benchmark report
     */
    generateBenchmarkReport(results) {
        const avgFPS = results.fps.reduce((a, b) => a + b, 0) / results.fps.length;
        const avgMemory = results.memoryUsage.length > 0 ? 
            results.memoryUsage.reduce((a, b) => a + b, 0) / results.memoryUsage.length : 0;
        const avgResponseTime = results.responseTimes.reduce((a, b) => a + b, 0) / results.responseTimes.length;

        return `
🎮 Snake Game Performance Benchmark Report
==========================================

📊 FPS Performance:
   Average FPS: ${avgFPS.toFixed(2)}
   Target: 60 FPS
   Status: ${avgFPS >= 30 ? '✅ Good' : '❌ Poor'}

💾 Memory Usage:
   Average Memory Increase: ${(avgMemory / 1024 / 1024).toFixed(2)} MB
   Status: ${avgMemory < 1024 * 1024 ? '✅ Good' : '❌ High'}

⚡ Response Time:
   Average Response Time: ${avgResponseTime.toFixed(2)}ms
   Target: < 16ms (60 FPS)
   Status: ${avgResponseTime < 16 ? '✅ Good' : '❌ Slow'}

Overall Performance: ${avgFPS >= 30 && avgMemory < 1024 * 1024 && avgResponseTime < 16 ? '✅ Excellent' : '⚠️ Needs Improvement'}
        `;
    }

    /**
     * Export test results
     */
    exportResults() {
        const results = {
            testResults: this.testSprite.generateReport(),
            timestamp: new Date().toISOString(),
            gameVersion: '1.0.0',
            browserInfo: navigator.userAgent,
            platform: navigator.platform
        };

        // Download results as JSON
        const dataStr = JSON.stringify(results, null, 2);
        const dataBlob = new Blob([dataStr], { type: 'application/json' });
        const url = URL.createObjectURL(dataBlob);
        
        const link = document.createElement('a');
        link.href = url;
        link.download = `snake-game-test-results-${Date.now()}.json`;
        link.click();
        
        URL.revokeObjectURL(url);
    }
}

// Initialize the test runner when the page loads
window.addEventListener('load', async () => {
    // Wait a bit for the game to initialize
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const tester = new SnakeGameTester();
    const initialized = await tester.initialize();
    
    if (initialized) {
        console.log('🧪 TestSprite framework initialized successfully!');
        console.log('Click the TestSprite panel to run tests');
        
        // Make tester globally available
        window.snakeGameTester = tester;
        
        // Add keyboard shortcut to show/hide tests (Ctrl+Shift+T)
        document.addEventListener('keydown', (e) => {
            if (e.ctrlKey && e.shiftKey && e.key === 'T') {
                e.preventDefault();
                if (tester.testSprite.testContainer.style.display === 'none') {
                    tester.testSprite.show();
                } else {
                    tester.testSprite.hide();
                }
            }
        });
    } else {
        console.error('Failed to initialize TestSprite framework');
    }
});