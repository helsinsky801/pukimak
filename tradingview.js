// TradingView Widget Integration
class TradingViewManager {
    constructor() {
        this.init();
    }

    init() {
        // Wait for both DOM and TradingView script to be ready
        this.waitForTradingView().then(() => {
            console.log('TradingView script loaded, initializing widgets...');
            this.createWidgets();
        }).catch((error) => {
            console.error('Error loading TradingView:', error);
        });
    }

    waitForTradingView() {
        return new Promise((resolve, reject) => {
            // Check if TradingView is already loaded
            if (typeof TradingView !== 'undefined') {
                resolve();
                return;
            }

            // Wait for DOM to be ready
            const initCheck = () => {
                if (document.readyState === 'complete' || document.readyState === 'interactive') {
                    // Check if TradingView script is loaded
                    if (typeof TradingView !== 'undefined') {
                        resolve();
                    } else {
                        // Wait a bit more for the script to load
                        setTimeout(() => {
                            if (typeof TradingView !== 'undefined') {
                                resolve();
                            } else {
                                reject(new Error('TradingView script failed to load'));
                            }
                        }, 1000);
                    }
                }
            };

            if (document.readyState === 'loading') {
                document.addEventListener('DOMContentLoaded', initCheck);
            } else {
                initCheck();
            }
        });
    }

    createWidgets() {
        console.log('Creating TradingView widget...');
        this.createAdvancedChart();
    }

    createAdvancedChart() {
        const container = document.getElementById('chart-advanced');
        if (!container) {
            console.error('Chart advanced container not found');
            return;
        }

        console.log('Creating advanced chart widget...');
        console.log('Container dimensions:', container.offsetWidth, 'x', container.offsetHeight);

        try {
            new TradingView.widget({
                "width": "100%",
                "height": 500,
                "symbol": "NASDAQ:AAPL", // Apple stock as example
                "interval": "D",
                "timezone": "Asia/Jakarta",
                "theme": "dark",
                "style": "1",
                "locale": "id",
                "toolbar_bg": "#1a1a2e",
                "enable_publishing": false,
                "allow_symbol_change": true,
                "container_id": "chart-advanced"
            });
            console.log('Advanced chart widget created successfully');
        } catch (error) {
            console.error('Error creating advanced chart:', error);
            container.innerHTML = '<div style="display: flex; align-items: center; justify-content: center; height: 100%; color: #ff6b6b; font-size: 1.2rem; background-color: #1a1a2e; padding: 2rem;">Error loading chart: ' + error.message + '</div>';
        }
    }





    // Method to update symbols dynamically
    updateSymbol(symbol) {
        // This would require reinitializing the widgets with new symbols
        console.log(`Updating symbol to: ${symbol}`);
    }
}

// Initialize TradingView widgets
const tradingViewManager = new TradingViewManager();
