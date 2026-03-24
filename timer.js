// Timer functionality for test mode

class Timer {
    constructor(duration, onTick, onComplete) {
        this.duration = duration; // in seconds
        this.remaining = duration;
        this.onTick = onTick;
        this.onComplete = onComplete;
        this.interval = null;
        this.isRunning = false;
    }

    start() {
        if (this.isRunning) return;
        
        this.isRunning = true;
        this.interval = setInterval(() => {
            this.remaining--;
            
            if (this.onTick) {
                this.onTick(this.remaining);
            }
            
            if (this.remaining <= 0) {
                this.stop();
                if (this.onComplete) {
                    this.onComplete();
                }
            }
        }, 1000);
    }

    stop() {
        if (this.interval) {
            clearInterval(this.interval);
            this.interval = null;
        }
        this.isRunning = false;
    }

    pause() {
        this.stop();
    }

    resume() {
        if (!this.isRunning && this.remaining > 0) {
            this.start();
        }
    }

    reset(newDuration) {
        this.stop();
        this.duration = newDuration || this.duration;
        this.remaining = this.duration;
    }

    getRemaining() {
        return this.remaining;
    }

    getFormatted() {
        const minutes = Math.floor(this.remaining / 60);
        const seconds = this.remaining % 60;
        return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    }
}

// Helper function to format time
function formatTime(seconds) {
    const minutes = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
}

// Helper function to update timer display with color coding
function updateTimerDisplay(seconds, displayElement) {
    if (!displayElement) return;
    
    displayElement.textContent = formatTime(seconds);
    
    const timerContainer = displayElement.closest('.timer');
    if (!timerContainer) return;
    
    // Remove existing classes
    timerContainer.classList.remove('warning', 'danger');
    
    // Add warning class at 2 minutes
    if (seconds <= 120 && seconds > 60) {
        timerContainer.classList.add('warning');
    }
    // Add danger class at 1 minute
    else if (seconds <= 60) {
        timerContainer.classList.add('danger');
    }
}
