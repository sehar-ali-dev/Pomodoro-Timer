// ===== Pomodoro Timer Application =====
// Advanced Pomodoro Timer with state management, sound notifications, and accessibility

class PomodoroTimer {
    constructor() {
        // Default timer settings (in minutes)
        this.durations = {
            work: 25,
            shortBreak: 5,
            longBreak: 15
        };

        // Current state
        this.currentSession = 'work';
        this.timeLeft = this.durations.work * 60; // in seconds
        this.totalTime = this.durations.work * 60;
        this.isRunning = false;
        this.intervalId = null;
        this.completedSessions = 0;
        this.soundEnabled = true;

        // DOM Elements
        this.timeDisplay = document.getElementById('time-display');
        this.sessionLabel = document.getElementById('session-label');
        this.sessionCount = document.getElementById('session-count');
        this.startBtn = document.getElementById('start-btn');
        this.pauseBtn = document.getElementById('pause-btn');
        this.resetBtn = document.getElementById('reset-btn');
        this.sessionBtns = document.querySelectorAll('.session-btn');
        this.progressCircle = document.querySelector('.progress-ring-circle');
        this.settingsToggle = document.getElementById('settings-toggle');
        this.settingsContent = document.getElementById('settings-content');
        this.saveSettingsBtn = document.getElementById('save-settings');

        // Progress ring circumference
        this.circumference = 2 * Math.PI * 90; // r = 90
        this.progressCircle.style.strokeDasharray = `${this.circumference} ${this.circumference}`;

        // Initialize
        this.init();
    }

    init() {
        this.loadSettings();
        this.bindEvents();
        this.updateDisplay();
        this.updateProgress();
        this.updateTheme();
    }

    // ===== Event Bindings =====
    bindEvents() {
        // Timer controls
        this.startBtn.addEventListener('click', () => this.start());
        this.pauseBtn.addEventListener('click', () => this.pause());
        this.resetBtn.addEventListener('click', () => this.reset());

        // Session selection
        this.sessionBtns.forEach(btn => {
            btn.addEventListener('click', (e) => this.switchSession(e.target.dataset.session));
        });

        // Settings panel
        this.settingsToggle.addEventListener('click', () => this.toggleSettings());
        this.saveSettingsBtn.addEventListener('click', () => this.saveSettings());

        // Keyboard shortcuts
        document.addEventListener('keydown', (e) => this.handleKeyboard(e));

        // Visibility change (pause when tab is hidden)
        document.addEventListener('visibilitychange', () => {
            if (document.hidden && this.isRunning) {
                this.pause();
            }
        });

        // Before unload warning
        window.addEventListener('beforeunload', (e) => {
            if (this.isRunning) {
                e.preventDefault();
                e.returnValue = '';
            }
        });
    }

    // ===== Timer Functions =====
    start() {
        if (this.isRunning) return;

        this.isRunning = true;
        this.updateButtonStates();
        this.announceTimerAction('started');

        this.intervalId = setInterval(() => {
            this.timeLeft--;
            this.updateDisplay();
            this.updateProgress();

            if (this.timeLeft <= 0) {
                this.completeSession();
            }
        }, 1000);
    }

    pause() {
        if (!this.isRunning) return;

        this.isRunning = false;
        clearInterval(this.intervalId);
        this.updateButtonStates();
        this.announceTimerAction('paused');
    }

    reset() {
        this.pause();
        this.timeLeft = this.durations[this.currentSession] * 60;
        this.totalTime = this.durations[this.currentSession] * 60;
        this.updateDisplay();
        this.updateProgress();
        this.announceTimerAction('reset');
    }

    completeSession() {
        this.pause();
        this.playNotificationSound();

        if (this.currentSession === 'work') {
            this.completedSessions++;
            this.sessionCount.textContent = this.completedSessions;
            this.saveProgress();

            // Determine next session
            if (this.completedSessions % 4 === 0) {
                this.switchSession('longBreak');
                this.announceSessionComplete('Work session complete! Time for a long break.');
            } else {
                this.switchSession('shortBreak');
                this.announceSessionComplete('Work session complete! Time for a short break.');
            }
        } else {
            this.switchSession('work');
            this.announceSessionComplete('Break complete! Time to focus again.');
        }

        // Show browser notification if permitted
        this.showBrowserNotification();
    }

    // ===== Session Management =====
    switchSession(sessionType) {
        if (this.isRunning) {
            const confirmSwitch = confirm('Timer is running. Switch session anyway?');
            if (!confirmSwitch) return;
            this.pause();
        }

        this.currentSession = sessionType;
        this.timeLeft = this.durations[sessionType] * 60;
        this.totalTime = this.durations[sessionType] * 60;

        // Update UI
        this.sessionBtns.forEach(btn => {
            btn.classList.remove('active');
            btn.setAttribute('aria-selected', 'false');
            if (btn.dataset.session === sessionType) {
                btn.classList.add('active');
                btn.setAttribute('aria-selected', 'true');
            }
        });

        this.updateDisplay();
        this.updateProgress();
        this.updateTheme();
        this.updateSessionLabel();
    }

    updateSessionLabel() {
        const labels = {
            work: 'Work Session',
            shortBreak: 'Short Break',
            longBreak: 'Long Break'
        };
        this.sessionLabel.textContent = labels[this.currentSession];
    }

    // ===== Display Updates =====
    updateDisplay() {
        const minutes = Math.floor(this.timeLeft / 60);
        const seconds = this.timeLeft % 60;
        this.timeDisplay.textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;

        // Update page title
        document.title = `${this.timeDisplay.textContent} - Pomodoro Timer`;
    }

    updateProgress() {
        const progress = this.timeLeft / this.totalTime;
        const offset = this.circumference * (1 - progress);
        this.progressCircle.style.strokeDashoffset = offset;
    }

    updateButtonStates() {
        this.startBtn.disabled = this.isRunning;
        this.pauseBtn.disabled = !this.isRunning;
    }

    updateTheme() {
        document.body.setAttribute('data-theme', this.currentSession);
    }

    // ===== Settings Management =====
    toggleSettings() {
        const isHidden = this.settingsContent.hasAttribute('hidden');
        this.settingsContent.hidden = !isHidden;
        this.settingsToggle.setAttribute('aria-expanded', !isHidden);
    }

    saveSettings() {
        const workDuration = parseInt(document.getElementById('work-duration').value);
        const shortBreakDuration = parseInt(document.getElementById('short-break-duration').value);
        const longBreakDuration = parseInt(document.getElementById('long-break-duration').value);
        this.soundEnabled = document.getElementById('sound-toggle').checked;

        // Validate inputs
        if (workDuration < 1 || workDuration > 60 ||
            shortBreakDuration < 1 || shortBreakDuration > 30 ||
            longBreakDuration < 1 || longBreakDuration > 60) {
            alert('Please enter valid duration values.');
            return;
        }

        this.durations.work = workDuration;
        this.durations.shortBreak = shortBreakDuration;
        this.durations.longBreak = longBreakDuration;

        // Save to localStorage
        localStorage.setItem('pomodoroSettings', JSON.stringify({
            durations: this.durations,
            soundEnabled: this.soundEnabled
        }));

        // Reset timer with new settings
        this.reset();
        this.toggleSettings();

        // Show confirmation
        this.showNotification('Settings saved successfully!');
    }

    loadSettings() {
        const savedSettings = localStorage.getItem('pomodoroSettings');
        if (savedSettings) {
            const settings = JSON.parse(savedSettings);
            this.durations = settings.durations || this.durations;
            this.soundEnabled = settings.soundEnabled !== undefined ? settings.soundEnabled : true;

            // Update input fields
            document.getElementById('work-duration').value = this.durations.work;
            document.getElementById('short-break-duration').value = this.durations.shortBreak;
            document.getElementById('long-break-duration').value = this.durations.longBreak;
            document.getElementById('sound-toggle').checked = this.soundEnabled;
        }

        // Load progress
        const savedProgress = localStorage.getItem('pomodoroProgress');
        if (savedProgress) {
            this.completedSessions = parseInt(savedProgress);
            this.sessionCount.textContent = this.completedSessions;
        }
    }

    saveProgress() {
        localStorage.setItem('pomodoroProgress', this.completedSessions.toString());
    }

    // ===== Sound Notifications =====
    playNotificationSound() {
        if (!this.soundEnabled) return;

        // Create audio context for notification sound
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();

        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);

        oscillator.frequency.value = 800;
        oscillator.type = 'sine';

        gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);

        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + 0.5);
    }

    // ===== Browser Notifications =====
    showBrowserNotification() {
        if ('Notification' in window && Notification.permission === 'granted') {
            const message = this.currentSession === 'work' 
                ? 'Break time is over! Ready to focus?' 
                : 'Great work! Time for a break.';
            
            new Notification('Pomodoro Timer', {
                body: message,
                icon: '🍅'
            });
        } else if ('Notification' in window && Notification.permission !== 'denied') {
            Notification.requestPermission();
        }
    }

    showNotification(message) {
        // Simple toast notification
        const toast = document.createElement('div');
        toast.textContent = message;
        toast.style.cssText = `
            position: fixed;
            bottom: 20px;
            right: 20px;
            background: #2ecc71;
            color: white;
            padding: 15px 25px;
            border-radius: 8px;
            box-shadow: 0 4px 6px rgba(0,0,0,0.1);
            animation: slideIn 0.3s ease;
            z-index: 1000;
        `;
        document.body.appendChild(toast);

        setTimeout(() => {
            toast.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => toast.remove(), 300);
        }, 3000);
    }

    // ===== Accessibility - Screen Reader Announcements =====
    announceTimerAction(action) {
        const announcement = document.createElement('div');
        announcement.setAttribute('role', 'status');
        announcement.setAttribute('aria-live', 'polite');
        announcement.className = 'sr-only';
        announcement.textContent = `Timer ${action}`;
        document.body.appendChild(announcement);
        setTimeout(() => announcement.remove(), 1000);
    }

    announceSessionComplete(message) {
        const announcement = document.createElement('div');
        announcement.setAttribute('role', 'alert');
        announcement.setAttribute('aria-live', 'assertive');
        announcement.className = 'sr-only';
        announcement.textContent = message;
        document.body.appendChild(announcement);
        setTimeout(() => announcement.remove(), 5000);
    }

    // ===== Keyboard Shortcuts =====
    handleKeyboard(e) {
        // Don't trigger shortcuts when typing in input fields
        if (e.target.tagName === 'INPUT') return;

        switch(e.key.toLowerCase()) {
            case ' ':
                e.preventDefault();
                if (this.isRunning) {
                    this.pause();
                } else {
                    this.start();
                }
                break;
            case 'r':
                this.reset();
                break;
            case '1':
                this.switchSession('work');
                break;
            case '2':
                this.switchSession('shortBreak');
                break;
            case '3':
                this.switchSession('longBreak');
                break;
            case 's':
                this.toggleSettings();
                break;
        }
    }
}

// ===== Initialize Application =====
document.addEventListener('DOMContentLoaded', () => {
    // Add screen reader only styles
    const style = document.createElement('style');
    style.textContent = `
        .sr-only {
            position: absolute;
            width: 1px;
            height: 1px;
            padding: 0;
            margin: -1px;
            overflow: hidden;
            clip: rect(0, 0, 0, 0);
            white-space: nowrap;
            border: 0;
        }
        @keyframes slideIn {
            from { transform: translateX(100%); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
        }
        @keyframes slideOut {
            from { transform: translateX(0); opacity: 1; }
            to { transform: translateX(100%); opacity: 0; }
        }
    `;
    document.head.appendChild(style);

    // Initialize timer
    new PomodoroTimer();
});
