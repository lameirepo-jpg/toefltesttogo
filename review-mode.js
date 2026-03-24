// Review Mode JavaScript - Display results and feedback

let testResult = null;
let sentenceData = [];
let emailPrompts = [];
let discussionPrompts = [];
let sampleResponses = {};

// Initialize review mode
document.addEventListener('DOMContentLoaded', async function() {
    // Load question data
    await loadQuestionData();
    
    // Load test result
    testResult = StorageManager.getLatestResult();
    
    if (!testResult) {
        alert('No test results found!');
        window.location.href = 'index.html';
        return;
    }
    
    // Display results
    displayResults();
});

// Load question data
async function loadQuestionData() {
    try {
        const sentenceResponse = await fetch('data/sentences.json');
        sentenceData = await sentenceResponse.json();
        
        const emailResponse = await fetch('data/email-prompts.json');
        emailPrompts = await emailResponse.json();
        
        const discussionResponse = await fetch('data/discussion-prompts.json');
        discussionPrompts = await discussionResponse.json();
        
        const samplesResponse = await fetch('data/sample-responses.json');
        sampleResponses = await samplesResponse.json();
    } catch (error) {
        console.error('Error loading data:', error);
        useFallbackData();
    }
}

function useFallbackData() {
    sentenceData = { sentences: [] };
    emailPrompts = { prompts: [] };
    discussionPrompts = { prompts: [] };
    sampleResponses = { emailSamples: [], discussionSamples: [] };
}

// Display all results
function displayResults() {
    const taskNumber = testResult.taskNumber;
    
    // Show relevant sections based on completed task
    if (taskNumber === 1 || taskNumber === 'all') {
        displayTask1Results();
    } else {
        document.getElementById('task1Review').style.display = 'none';
    }
    
    if (taskNumber === 2 || taskNumber === 'all') {
        displayTask2Results();
    } else {
        document.getElementById('task2Review').style.display = 'none';
    }
    
    if (taskNumber === 3 || taskNumber === 'all') {
        displayTask3Results();
    } else {
        document.getElementById('task3Review').style.display = 'none';
    }
    
    // Update score summary
    updateScoreSummary();
}

// Update score summary section
function updateScoreSummary() {
    const taskNumber = testResult.taskNumber;
    
    // Task 1 score
    if (testResult.task1 && testResult.task1.score !== undefined) {
        const total = sentenceData.sentences?.length || 10;
        const score = testResult.task1.score;
        const percentage = Math.round((score / total) * 100);
        
        document.getElementById('task1Score').textContent = score;
        document.querySelector('.score-total').textContent = `/ ${total}`;
        document.getElementById('task1Percentage').textContent = `${percentage}%`;
    }
    
    // Task 2 status
    if (testResult.task2 && testResult.task2.content) {
        document.getElementById('task2Status').innerHTML = 
            '<span class="status-badge">Completed</span>';
    }
    
    // Task 3 status
    if (testResult.task3 && testResult.task3.content) {
        const wordCount = testResult.task3.wordCount;
        const meetsRequirement = wordCount >= 100;
        const badgeClass = meetsRequirement ? 'status-badge' : 'status-badge' ;
        document.getElementById('task3Status').innerHTML = 
            `<span class="${badgeClass}">Completed (${wordCount} words)</span>`;
    }
}

// Display Task 1 results
function displayTask1Results() {
    const container = document.getElementById('sentenceReviews');
    container.innerHTML = '';
    
    const sentences = sentenceData.sentences || [];
    const answers = testResult.task1.answers || [];
    
    answers.forEach((answer, idx) => {
        const sentence = sentences[idx];
        if (!sentence) return;
        
        const correctOrder = sentence.correctOrder;
        const isCorrect = JSON.stringify(answer) === JSON.stringify(correctOrder);
        
        const reviewItem = document.createElement('div');
        reviewItem.className = `sentence-review-item ${isCorrect ? 'correct' : 'incorrect'}`;
        
        // Build sentence from answer
        const yourSentence = answer.map(i => sentence.words[i]).join(' ');
        const correctSentence = correctOrder.map(i => sentence.words[i]).join(' ');
        
        reviewItem.innerHTML = `
            <div class="sentence-header">
                <span class="sentence-number">Sentence ${idx + 1}</span>
                <span class="result-badge ${isCorrect ? 'correct' : 'incorrect'}">
                    ${isCorrect ? '✓ Correct' : '✗ Incorrect'}
                </span>
            </div>
            <div class="your-answer">
                <strong>Your Answer:</strong>
                ${yourSentence || '(No answer provided)'}
            </div>
            ${!isCorrect ? `
                <div class="correct-answer">
                    <strong>Correct Answer:</strong>
                    ${correctSentence}
                </div>
            ` : ''}
        `;
        
        container.appendChild(reviewItem);
    });
}

// Display Task 2 results
function displayTask2Results() {
    const task2Data = testResult.task2;
    
    if (!task2Data || !task2Data.content) {
        document.getElementById('task2Review').style.display = 'none';
        return;
    }
    
    // Display metadata
    document.getElementById('emailStyleUsed').textContent = 
        task2Data.style.charAt(0).toUpperCase() + task2Data.style.slice(1);
    document.getElementById('emailWordCountReview').textContent = task2Data.wordCount;
    
    // Display prompt (would need to match with original prompt)
    document.getElementById('emailPromptReview').textContent = 
        'Write an email based on the given purpose and bullet points.';
    
    // Display user's response
    document.getElementById('emailResponseDisplay').textContent = task2Data.content;
    
    // Display sample response
    const samples = sampleResponses.emailSamples || [];
    if (samples.length > 0) {
        const sample = samples[0];
        document.getElementById('emailSampleDisplay').textContent = sample.response || 
            'Sample response not available.';
        
        const notesList = document.getElementById('emailSampleNotes');
        notesList.innerHTML = '';
        (sample.strengths || ['Clear structure', 'Appropriate tone', 'All points addressed']).forEach(strength => {
            const li = document.createElement('li');
            li.textContent = strength;
            notesList.appendChild(li);
        });
    } else {
        // Default sample
        document.getElementById('emailSampleDisplay').textContent = 
            'Dear [Recipient],\n\nI am writing to inquire about...\n\n[Body paragraphs addressing all bullet points]\n\nThank you for your time and consideration.\n\nBest regards,\n[Your name]';
        
        const notesList = document.getElementById('emailSampleNotes');
        notesList.innerHTML = `
            <li>Clear and appropriate greeting</li>
            <li>States purpose in opening</li>
            <li>Addresses all required points</li>
            <li>Professional and polite tone</li>
            <li>Appropriate closing</li>
        `;
    }
}

// Display Task 3 results
function displayTask3Results() {
    const task3Data = testResult.task3;
    
    if (!task3Data || !task3Data.content) {
        document.getElementById('task3Review').style.display = 'none';
        return;
    }
    
    // Display metadata
    const wordCount = task3Data.wordCount;
    document.getElementById('discussionWordCountReview').textContent = wordCount;
    
    const statusIndicator = document.getElementById('wordCountStatus');
    if (wordCount >= 100) {
        statusIndicator.textContent = '✓ Requirement met';
        statusIndicator.className = 'status-indicator met';
    } else {
        statusIndicator.textContent = '⚠ Below minimum';
        statusIndicator.className = 'status-indicator not-met';
    }
    
    // Display prompt (would need to match with original)
    document.getElementById('professorQuestionReview').textContent = 
        'Respond to the professor\'s question with your opinion and supporting details.';
    
    // Display user's response
    document.getElementById('discussionResponseDisplay').textContent = task3Data.content;
    
    // Display sample response
    const samples = sampleResponses.discussionSamples || [];
    if (samples.length > 0) {
        const sample = samples[0];
        document.getElementById('discussionSampleDisplay').textContent = sample.response || 
            'Sample response not available.';
        
        const notesList = document.getElementById('discussionSampleNotes');
        notesList.innerHTML = '';
        (sample.strengths || ['Clear opinion', 'Good examples', 'Well-organized']).forEach(strength => {
            const li = document.createElement('li');
            li.textContent = strength;
            notesList.appendChild(li);
        });
    } else {
        // Default sample
        document.getElementById('discussionSampleDisplay').textContent = 
            'I believe that [clear opinion statement]. While both students make valid points, I think [your perspective].\n\nFor example, [specific example or detail supporting your view]. This demonstrates that [explanation].\n\nAdditionally, [another supporting point]. Therefore, I conclude that [restate opinion].';
        
        const notesList = document.getElementById('discussionSampleNotes');
        notesList.innerHTML = `
            <li>Clear opinion stated in first sentence</li>
            <li>Acknowledges other perspectives</li>
            <li>Provides specific examples</li>
            <li>Well-organized with transitions</li>
            <li>Meets word count requirement</li>
        `;
    }
}

// Navigation functions
function goHome() {
    localStorage.setItem('clearOnHome', 'true');
    window.location.href = 'index.html';
}

function practiceAgain() {
    localStorage.setItem('clearOnHome', 'true');
    window.location.href = 'index.html';
}

function exportResults() {
    // Create text summary of results
    let summary = '=== TOEFL Writing Test Results ===\n\n';
    summary += `Date: ${new Date(testResult.timestamp).toLocaleString()}\n\n`;
    
    if (testResult.task1) {
        summary += `Task 1 - Build a Sentence\n`;
        summary += `Score: ${testResult.task1.score} / ${sentenceData.sentences?.length || 10}\n\n`;
    }
    
    if (testResult.task2) {
        summary += `Task 2 - Email Writing\n`;
        summary += `Style: ${testResult.task2.style}\n`;
        summary += `Word Count: ${testResult.task2.wordCount}\n`;
        summary += `Content:\n${testResult.task2.content}\n\n`;
    }
    
    if (testResult.task3) {
        summary += `Task 3 - Academic Discussion\n`;
        summary += `Word Count: ${testResult.task3.wordCount}\n`;
        summary += `Content:\n${testResult.task3.content}\n\n`;
    }
    
    // Copy to clipboard
    navigator.clipboard.writeText(summary).then(() => {
        alert('Results copied to clipboard!');
    }).catch(() => {
        // Fallback: download as file
        const blob = new Blob([summary], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `toefl-results-${Date.now()}.txt`;
        a.click();
        URL.revokeObjectURL(url);
    });
}
