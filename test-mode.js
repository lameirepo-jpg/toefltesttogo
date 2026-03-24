// Test Mode JavaScript - Main functionality

let currentTask = 1;
let currentQuestion = 0;
let timer = null;
let testData = {
    task1: {
        answers: [],
        score: 0
    },
    task2: {
        style: 'informal',
        content: '',
        wordCount: 0
    },
    task3: {
        content: '',
        wordCount: 0
    }
};

// Question data (will be loaded from JSON files)
let sentenceData = [];
let emailPrompts = [];
let discussionPrompts = [];

// Initialize test mode
document.addEventListener('DOMContentLoaded', async function() {
    // Load question data
    await loadQuestionData();
    
    // Get selected task from localStorage
    const selectedTask = parseInt(localStorage.getItem('selectedTask') || '1');
    currentTask = selectedTask;
    
    // Hide loading screen
    document.getElementById('loadingScreen').style.display = 'none';
    
    // Initialize the selected task
    initializeTask(currentTask);
});

// Load question data from JSON files
async function loadQuestionData() {
    try {
        // Load sentence data
        const sentenceResponse = await fetch('data/sentences.json');
        sentenceData = await sentenceResponse.json();
        
        // Load email prompts
        const emailResponse = await fetch('data/email-prompts.json');
        emailPrompts = await emailResponse.json();
        
        // Load discussion prompts
        const discussionResponse = await fetch('data/discussion-prompts.json');
        discussionPrompts = await discussionResponse.json();
    } catch (error) {
        console.error('Error loading question data:', error);
        // Use fallback data if files don't exist
        useFallbackData();
    }
}

// Fallback data if JSON files are not available
function useFallbackData() {
    sentenceData = {
        sentences: [
            {
                id: 1,
                words: ["The", "students", "are", "studying", "in", "the", "library"],
                correctOrder: [0, 1, 2, 3, 4, 5, 6]
            }
        ]
    };
    
    emailPrompts = {
        prompts: [
            {
                id: 1,
                purpose: "Request information about a campus event",
                bulletPoints: [
                    "Ask about the date and time",
                    "Inquire about registration process",
                    "Request information about parking"
                ]
            }
        ]
    };
    
    discussionPrompts = {
        prompts: [
            {
                id: 1,
                professorQuestion: "Some people believe that technology has made our lives more complicated rather than simpler. What is your opinion on this matter?",
                student1Response: "I think technology has definitely made things simpler. We can now communicate instantly with people around the world and access information in seconds.",
                student2Response: "I disagree. While technology offers convenience, it has created new problems like information overload and constant connectivity that can be stressful."
            }
        ]
    };
}

// Initialize specific task
function initializeTask(taskNum) {
    // Hide all tasks
    document.getElementById('task1').style.display = 'none';
    document.getElementById('task2').style.display = 'none';
    document.getElementById('task3').style.display = 'none';
    
    // Update task title
    const taskTitles = {
        1: 'Task 1: Build a Sentence',
        2: 'Task 2: Write an Email',
        3: 'Task 3: Academic Discussion'
    };
    document.getElementById('taskTitle').textContent = taskTitles[taskNum];
    
    // Initialize specific task
    switch(taskNum) {
        case 1:
            initializeTask1();
            break;
        case 2:
            initializeTask2();
            break;
        case 3:
            initializeTask3();
            break;
    }
}

// ===== TASK 1: BUILD A SENTENCE =====
function initializeTask1() {
    document.getElementById('task1').style.display = 'block';
    currentQuestion = 0;
    
    // Hide timer for task 1 (no time limit)
    document.getElementById('timer').style.display = 'none';
    
    // Load first sentence
    loadSentence(currentQuestion);
    
    // Setup event listeners
    document.getElementById('clearBtn').onclick = clearSentence;
    document.getElementById('nextBtn').onclick = nextSentence;
}

function loadSentence(index) {
    const sentences = sentenceData.sentences || [];
    if (index >= sentences.length) {
        completeTask1();
        return;
    }
    
    const sentence = sentences[index];
    
    // Update progress
    document.getElementById('progressText').textContent = 
        `Question ${index + 1} of ${sentences.length}`;
    
    // Clear previous content
    const dropZone = document.getElementById('dropZone');
    const wordBank = document.getElementById('wordBank');
    dropZone.innerHTML = '<div class="drop-placeholder">Drag words here to build your sentence</div>';
    wordBank.innerHTML = '';
    
    // Create word items
    sentence.words.forEach((word, idx) => {
        const wordItem = document.createElement('div');
        wordItem.className = 'word-item';
        wordItem.textContent = word;
        wordItem.draggable = true;
        wordItem.dataset.index = idx;
        
        // Drag events
        wordItem.addEventListener('dragstart', handleDragStart);
        wordItem.addEventListener('dragend', handleDragEnd);
        
        wordBank.appendChild(wordItem);
    });
    
    // Setup drop zone
    dropZone.addEventListener('dragover', handleDragOver);
    dropZone.addEventListener('drop', handleDrop);
    dropZone.addEventListener('dragleave', handleDragLeave);
}

let draggedElement = null;

function handleDragStart(e) {
    draggedElement = e.target;
    e.target.classList.add('dragging');
    e.dataTransfer.effectAllowed = 'move';
}

function handleDragEnd(e) {
    e.target.classList.remove('dragging');
}

function handleDragOver(e) {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    e.currentTarget.classList.add('drag-over');
}

function handleDragLeave(e) {
    e.currentTarget.classList.remove('drag-over');
}

function handleDrop(e) {
    e.preventDefault();
    e.currentTarget.classList.remove('drag-over');
    
    const dropZone = document.getElementById('dropZone');
    const placeholder = dropZone.querySelector('.drop-placeholder');
    
    if (placeholder) {
        placeholder.remove();
    }
    
    if (draggedElement) {
        // Clone the word and add to drop zone
        const clone = draggedElement.cloneNode(true);
        clone.classList.add('in-sentence');
        clone.draggable = false;
        
        // Add click to remove
        clone.onclick = function() {
            this.remove();
            if (dropZone.children.length === 0) {
                dropZone.innerHTML = '<div class="drop-placeholder">Drag words here to build your sentence</div>';
            }
        };
        
        dropZone.appendChild(clone);
    }
}

function clearSentence() {
    const dropZone = document.getElementById('dropZone');
    dropZone.innerHTML = '<div class="drop-placeholder">Drag words here to build your sentence</div>';
}

function nextSentence() {
    // Save current answer
    const dropZone = document.getElementById('dropZone');
    const words = Array.from(dropZone.querySelectorAll('.word-item'));
    const answer = words.map(w => parseInt(w.dataset.index));
    
    testData.task1.answers.push(answer);
    
    // Move to next sentence
    currentQuestion++;
    loadSentence(currentQuestion);
}

function completeTask1() {
    // Calculate score
    const sentences = sentenceData.sentences || [];
    let correct = 0;
    
    testData.task1.answers.forEach((answer, idx) => {
        const correctOrder = sentences[idx].correctOrder;
        if (JSON.stringify(answer) === JSON.stringify(correctOrder)) {
            correct++;
        }
    });
    
    testData.task1.score = correct;
    
    // Save and move to review
    saveAndFinish();
}

// ===== TASK 2: WRITE AN EMAIL =====
function initializeTask2() {
    document.getElementById('task2').style.display = 'block';
    
    // Show timer (7 minutes = 420 seconds)
    document.getElementById('timer').style.display = 'flex';
    document.getElementById('progress').style.display = 'none';
    
    // Load random email prompt
    const prompts = emailPrompts.prompts || [];
    const prompt = prompts[Math.floor(Math.random() * prompts.length)];
    
    document.getElementById('emailPurpose').textContent = prompt.purpose;
    
    const bulletList = document.getElementById('emailBullets');
    bulletList.innerHTML = '';
    prompt.bulletPoints.forEach(point => {
        const li = document.createElement('li');
        li.textContent = point;
        bulletList.appendChild(li);
    });
    
    // Setup word counter
    const editor = document.getElementById('emailEditor');
    const wordCountDisplay = document.getElementById('emailWordCount');
    
    editor.addEventListener('input', function() {
        const text = this.value.trim();
        const wordCount = text ? text.split(/\s+/).length : 0;
        wordCountDisplay.textContent = `Words: ${wordCount}`;
        
        // Auto-save
        StorageManager.autoSave('task2', this.value);
    });
    
    // Load auto-saved content if exists
    const autoSaved = StorageManager.loadAutoSave('task2');
    if (autoSaved) {
        editor.value = autoSaved.content;
        editor.dispatchEvent(new Event('input'));
    }
    
    // Setup submit button
    document.getElementById('submitEmailBtn').onclick = completeTask2;
    
    // Start timer
    startTimer(420, completeTask2);
}

function completeTask2() {
    if (timer) timer.stop();
    
    const editor = document.getElementById('emailEditor');
    const style = document.querySelector('input[name="emailStyle"]:checked').value;
    const text = editor.value.trim();
    const wordCount = text ? text.split(/\s+/).length : 0;
    
    testData.task2 = {
        style: style,
        content: text,
        wordCount: wordCount
    };
    
    StorageManager.clearAutoSave('task2');
    saveAndFinish();
}

// ===== TASK 3: ACADEMIC DISCUSSION =====
function initializeTask3() {
    document.getElementById('task3').style.display = 'block';
    
    // Show timer (10 minutes = 600 seconds)
    document.getElementById('timer').style.display = 'flex';
    document.getElementById('progress').style.display = 'none';
    
    // Load random discussion prompt
    const prompts = discussionPrompts.prompts || [];
    const prompt = prompts[Math.floor(Math.random() * prompts.length)];
    
    document.getElementById('professorQuestion').textContent = prompt.professorQuestion;
    document.getElementById('student1Response').textContent = prompt.student1Response;
    document.getElementById('student2Response').textContent = prompt.student2Response;
    
    // Setup word counter
    const editor = document.getElementById('discussionEditor');
    const wordCountDisplay = document.getElementById('discussionWordCount');
    
    editor.addEventListener('input', function() {
        const text = this.value.trim();
        const wordCount = text ? text.split(/\s+/).length : 0;
        wordCountDisplay.textContent = `Words: ${wordCount} / 100 minimum`;
        
        if (wordCount >= 100) {
            wordCountDisplay.classList.add('minimum-met');
        } else {
            wordCountDisplay.classList.remove('minimum-met');
        }
        
        // Auto-save
        StorageManager.autoSave('task3', this.value);
    });
    
    // Load auto-saved content if exists
    const autoSaved = StorageManager.loadAutoSave('task3');
    if (autoSaved) {
        editor.value = autoSaved.content;
        editor.dispatchEvent(new Event('input'));
    }
    
    // Setup submit button
    document.getElementById('submitDiscussionBtn').onclick = completeTask3;
    
    // Start timer
    startTimer(600, completeTask3);
}

function completeTask3() {
    if (timer) timer.stop();
    
    const editor = document.getElementById('discussionEditor');
    const text = editor.value.trim();
    const wordCount = text ? text.split(/\s+/).length : 0;
    
    testData.task3 = {
        content: text,
        wordCount: wordCount
    };
    
    StorageManager.clearAutoSave('task3');
    saveAndFinish();
}

// ===== TIMER FUNCTIONS =====
function startTimer(seconds, onComplete) {
    const timeDisplay = document.getElementById('timeDisplay');
    
    timer = new Timer(
        seconds,
        (remaining) => {
            updateTimerDisplay(remaining, timeDisplay);
        },
        onComplete
    );
    
    timer.start();
}

// ===== SAVE AND FINISH =====
function saveAndFinish() {
    // Add metadata
    testData.completedAt = new Date().toISOString();
    testData.taskNumber = currentTask;
    
    // Save to history
    StorageManager.saveToHistory(testData);
    
    // Redirect to review mode
    window.location.href = 'review-mode.html';
}
