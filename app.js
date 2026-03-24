// Main App JavaScript for Landing Page

function startTask(taskNumber) {
    // Save task selection to localStorage
    localStorage.setItem('selectedTask', taskNumber);
    localStorage.setItem('testMode', 'single');
    
    // Redirect to test mode
    window.location.href = 'test-mode.html';
}

function startFullTest() {
    // Save full test mode
    localStorage.setItem('testMode', 'full');
    localStorage.setItem('selectedTask', 1); // Start with task 1
    
    // Redirect to test mode
    window.location.href = 'test-mode.html';
}

function viewHistory() {
    // Check if there are any saved results
    const history = JSON.parse(localStorage.getItem('testHistory') || '[]');
    
    if (history.length === 0) {
        alert('No test history found. Complete a test first!');
        return;
    }
    
    // Redirect to review mode with latest result
    window.location.href = 'review-mode.html';
}

// Initialize page
document.addEventListener('DOMContentLoaded', function() {
    console.log('TOEFL Writing App initialized');
    
    // Clear any ongoing test data when returning to home
    const clearOnHome = localStorage.getItem('clearOnHome');
    if (clearOnHome === 'true') {
        localStorage.removeItem('currentTest');
        localStorage.removeItem('clearOnHome');
    }
});
