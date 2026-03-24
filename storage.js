// LocalStorage management for saving and loading test data

const StorageManager = {
    // Save current test state
    saveCurrentTest(data) {
        localStorage.setItem('currentTest', JSON.stringify(data));
    },

    // Load current test state
    loadCurrentTest() {
        const data = localStorage.getItem('currentTest');
        return data ? JSON.parse(data) : null;
    },

    // Clear current test
    clearCurrentTest() {
        localStorage.removeItem('currentTest');
    },

    // Save completed test to history
    saveToHistory(testData) {
        const history = this.getHistory();
        
        // Add timestamp
        testData.timestamp = new Date().toISOString();
        testData.id = Date.now();
        
        // Add to beginning of array
        history.unshift(testData);
        
        // Keep only last 10 tests
        if (history.length > 10) {
            history.pop();
        }
        
        localStorage.setItem('testHistory', JSON.stringify(history));
    },

    // Get test history
    getHistory() {
        const data = localStorage.getItem('testHistory');
        return data ? JSON.parse(data) : [];
    },

    // Get latest test result
    getLatestResult() {
        const history = this.getHistory();
        return history.length > 0 ? history[0] : null;
    },

    // Get specific test by ID
    getTestById(id) {
        const history = this.getHistory();
        return history.find(test => test.id === id);
    },

    // Clear all history
    clearHistory() {
        localStorage.removeItem('testHistory');
    },

    // Auto-save functionality for writing tasks
    autoSave(taskId, content) {
        const key = `autosave_${taskId}`;
        const data = {
            content: content,
            timestamp: new Date().toISOString()
        };
        localStorage.setItem(key, JSON.stringify(data));
    },

    // Load auto-saved content
    loadAutoSave(taskId) {
        const key = `autosave_${taskId}`;
        const data = localStorage.getItem(key);
        return data ? JSON.parse(data) : null;
    },

    // Clear auto-save
    clearAutoSave(taskId) {
        const key = `autosave_${taskId}`;
        localStorage.removeItem(key);
    }
};

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = StorageManager;
}
