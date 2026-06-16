// SVG templates for weapons
const SVGS = {
    rock: `
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
            <path d="M12 2L4 7v10l8 5 8-5V7l-8-5z" />
            <path d="M12 2v20" opacity="0.3" />
            <path d="M12 12l8-5" opacity="0.3" />
            <path d="M12 12L4 7" opacity="0.3" />
            <circle cx="12" cy="12" r="3.5" fill="currentColor" fill-opacity="0.1" />
        </svg>
    `,
    paper: `
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
            <polyline points="14 2 14 8 20 8" />
            <line x1="16" y1="13" x2="8" y2="13" />
            <line x1="16" y1="17" x2="8" y2="17" />
        </svg>
    `,
    scissors: `
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="6" cy="6" r="3" />
            <circle cx="6" cy="18" r="3" />
            <line x1="9.8" y1="8.5" x2="20" y2="17" />
            <line x1="9.8" y1="15.5" x2="20" y2="7" />
        </svg>
    `,
    placeholder: `
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" opacity="0.3">
            <circle cx="12" cy="12" r="10" />
            <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
            <line x1="12" y1="17" x2="12.01" y2="17" />
        </svg>
    `,
    sun: `
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="12" cy="12" r="5" />
            <line x1="12" y1="1" x2="12" y2="3" />
            <line x1="12" y1="21" x2="12" y2="23" />
            <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
            <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
            <line x1="1" y1="12" x2="3" y2="12" />
            <line x1="21" y1="12" x2="23" y2="12" />
            <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
            <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
        </svg>
    `,
    moon: `
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
            <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
        </svg>
    `
};

// State Variables
let playerScore = 0;
let cpuScore = 0;
let tieScore = 0;
let roundCount = 0;
let soundEnabled = true;
let audioCtx = null;

// DOM Elements
const playerScoreVal = document.getElementById('player-score-val');
const cpuScoreVal = document.getElementById('cpu-score-val');
const tieScoreVal = document.getElementById('tie-score-val');

const playerPreview = document.getElementById('player-preview');
const cpuPreview = document.getElementById('cpu-preview');

const resultText = document.getElementById('result-text');
const weaponBtns = document.querySelectorAll('.weapon-btn');
const resetBtn = document.getElementById('reset-btn');
const soundToggle = document.getElementById('sound-toggle');
const historyList = document.getElementById('history-list');
const themeToggleBtn = document.getElementById('theme-toggle');

// Initialize Sound
function initAudio() {
    if (!audioCtx) {
        audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
}

function playSynthSound(type) {
    if (!soundEnabled) return;
    
    try {
        initAudio();
        if (!audioCtx) return;
        
        if (audioCtx.state === 'suspended') {
            audioCtx.resume();
        }
        
        const now = audioCtx.currentTime;
        
        if (type === 'tick') {
            // Short high click for hand shake rhythm
            const osc = audioCtx.createOscillator();
            const gain = audioCtx.createGain();
            osc.connect(gain);
            gain.connect(audioCtx.destination);
            
            osc.type = 'sine';
            osc.frequency.setValueAtTime(600, now);
            gain.gain.setValueAtTime(0.04, now);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);
            
            osc.start(now);
            osc.stop(now + 0.05);
        } else if (type === 'click') {
            // General button click
            const osc = audioCtx.createOscillator();
            const gain = audioCtx.createGain();
            osc.connect(gain);
            gain.connect(audioCtx.destination);
            
            osc.type = 'sine';
            osc.frequency.setValueAtTime(400, now);
            osc.frequency.exponentialRampToValueAtTime(800, now + 0.08);
            gain.gain.setValueAtTime(0.05, now);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
            
            osc.start(now);
            osc.stop(now + 0.08);
        } else if (type === 'win') {
            // Upbeat major triad arpeggio
            const duration = 0.4;
            const notes = [523.25, 659.25, 783.99, 1046.50]; // C5, E5, G5, C6
            
            notes.forEach((freq, idx) => {
                const osc = audioCtx.createOscillator();
                const gain = audioCtx.createGain();
                osc.connect(gain);
                gain.connect(audioCtx.destination);
                
                osc.type = 'triangle';
                osc.frequency.setValueAtTime(freq, now + idx * 0.07);
                gain.gain.setValueAtTime(0.08, now + idx * 0.07);
                gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.07 + 0.2);
                
                osc.start(now + idx * 0.07);
                osc.stop(now + idx * 0.07 + 0.2);
            });
        } else if (type === 'lose') {
            // Downward sad slide
            const osc = audioCtx.createOscillator();
            const gain = audioCtx.createGain();
            osc.connect(gain);
            gain.connect(audioCtx.destination);
            
            osc.type = 'sawtooth';
            osc.frequency.setValueAtTime(220, now);
            osc.frequency.linearRampToValueAtTime(110, now + 0.45);
            
            gain.gain.setValueAtTime(0.08, now);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 0.45);
            
            osc.start(now);
            osc.stop(now + 0.45);
        } else if (type === 'tie') {
            // Neutral pitch
            const osc = audioCtx.createOscillator();
            const gain = audioCtx.createGain();
            osc.connect(gain);
            gain.connect(audioCtx.destination);
            
            osc.type = 'sine';
            osc.frequency.setValueAtTime(349.23, now); // F4
            osc.frequency.setValueAtTime(349.23, now + 0.1);
            gain.gain.setValueAtTime(0.06, now);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 0.35);
            
            osc.start(now);
            osc.stop(now + 0.35);
        } else if (type === 'reset') {
            // Whoosh slide down
            const osc = audioCtx.createOscillator();
            const gain = audioCtx.createGain();
            osc.connect(gain);
            gain.connect(audioCtx.destination);
            
            osc.type = 'sine';
            osc.frequency.setValueAtTime(880, now);
            osc.frequency.exponentialRampToValueAtTime(220, now + 0.4);
            gain.gain.setValueAtTime(0.06, now);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 0.4);
            
            osc.start(now);
            osc.stop(now + 0.4);
        }
    } catch (err) {
        console.warn('Audio synthesis issue:', err);
    }
}

// Logic: Who Wins?
function getOutcome(player, cpu) {
    if (player === cpu) return 'tie';
    if (
        (player === 'rock' && cpu === 'scissors') ||
        (player === 'paper' && cpu === 'rock') ||
        (player === 'scissors' && cpu === 'paper')
    ) {
        return 'win';
    }
    return 'lose';
}

// Animation & Interaction: Play a round
function playRound(playerChoice) {
    playSynthSound('click');
    
    // Disable inputs during battle
    weaponBtns.forEach(btn => btn.classList.add('disabled'));
    resetBtn.disabled = true;
    
    // Clear display states
    resultText.classList.remove('show', 'win', 'lose', 'tie');
    
    // Clear glow styles
    playerPreview.className = 'hand-preview';
    cpuPreview.className = 'hand-preview';
    
    // Set placeholder fists for shaking
    playerPreview.innerHTML = SVGS.rock;
    cpuPreview.innerHTML = SVGS.rock;
    
    // Apply shake animation classes
    playerPreview.classList.add('shake-player');
    cpuPreview.classList.add('shake-cpu');
    
    // Play rhythmic ticking matching the hand shake
    const tickIntervals = [0, 250, 500, 750];
    tickIntervals.forEach(delay => {
        setTimeout(() => playSynthSound('tick'), delay);
    });
    
    // Battle logic unfolds after 1 second shake
    setTimeout(() => {
        // Stop shaking
        playerPreview.classList.remove('shake-player');
        cpuPreview.classList.remove('shake-cpu');
        
        // Random computer choice
        const options = ['rock', 'paper', 'scissors'];
        const cpuChoice = options[Math.floor(Math.random() * options.length)];
        
        // Populate actual choices
        playerPreview.innerHTML = SVGS[playerChoice];
        cpuPreview.innerHTML = SVGS[cpuChoice];
        
        // Apply glows
        playerPreview.classList.add(`${playerChoice}-glow`);
        cpuPreview.classList.add(`${cpuChoice}-glow`);
        
        // Determine outcome
        const outcome = getOutcome(playerChoice, cpuChoice);
        roundCount++;
        
        // Score logic
        let outcomeText = '';
        if (outcome === 'win') {
            playerScore++;
            bumpScore(playerScoreVal);
            playerScoreVal.textContent = playerScore;
            outcomeText = 'You Win!';
            resultText.classList.add('win');
            playSynthSound('win');
        } else if (outcome === 'lose') {
            cpuScore++;
            bumpScore(cpuScoreVal);
            cpuScoreVal.textContent = cpuScore;
            outcomeText = 'CPU Wins!';
            resultText.classList.add('lose');
            playSynthSound('lose');
        } else {
            tieScore++;
            bumpScore(tieScoreVal);
            tieScoreVal.textContent = tieScore;
            outcomeText = 'It\'s a Tie!';
            resultText.classList.add('tie');
            playSynthSound('tie');
        }
        
        // Announce outcome
        resultText.textContent = outcomeText;
        resultText.classList.add('show');
        
        // Log to history
        addHistoryLog(roundCount, playerChoice, cpuChoice, outcome);
        
        // Re-enable inputs
        weaponBtns.forEach(btn => btn.classList.remove('disabled'));
        resetBtn.disabled = false;
        
    }, 1000);
}

// Visual feedback: Score bump scale
function bumpScore(element) {
    element.classList.add('score-bump');
    setTimeout(() => {
        element.classList.remove('score-bump');
    }, 300);
}

// Log builder
function addHistoryLog(round, player, cpu, outcome) {
    const item = document.createElement('div');
    item.className = 'history-item';
    
    item.innerHTML = `
        <span class="round-badge">#${round}</span>
        <div class="round-choices">
            <span class="choice-mini ${player}">${player}</span>
            <span style="opacity:0.3">vs</span>
            <span class="choice-mini ${cpu}">${cpu}</span>
        </div>
        <span class="outcome-badge ${outcome}">${outcome}</span>
    `;
    
    // Prepend to top of log list
    historyList.insertBefore(item, historyList.firstChild);
    
    // Auto-scroll list to top
    historyList.scrollTop = 0;
}

// Action: Reset Game
function resetGame() {
    playSynthSound('reset');
    
    // Clear values
    playerScore = 0;
    cpuScore = 0;
    tieScore = 0;
    roundCount = 0;
    
    playerScoreVal.textContent = playerScore;
    cpuScoreVal.textContent = cpuScore;
    tieScoreVal.textContent = tieScore;
    
    // Reset previews
    playerPreview.className = 'hand-preview';
    cpuPreview.className = 'hand-preview';
    playerPreview.innerHTML = SVGS.placeholder;
    cpuPreview.innerHTML = SVGS.placeholder;
    
    // Clear result banner
    resultText.classList.remove('show', 'win', 'lose', 'tie');
    resultText.textContent = '';
    
    // Clear history list
    historyList.innerHTML = '';
}

// Event Listeners
weaponBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
        const choice = btn.dataset.weapon;
        playRound(choice);
    });
});

resetBtn.addEventListener('click', resetGame);

soundToggle.addEventListener('change', (e) => {
    soundEnabled = e.target.checked;
    playSynthSound('click');
});

// Theme Toggle Functions
function initTheme() {
    const savedTheme = localStorage.getItem('theme');
    const systemPrefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;
    
    if (savedTheme === 'light' || (!savedTheme && systemPrefersLight)) {
        document.body.classList.add('light-theme');
        themeToggleBtn.innerHTML = SVGS.moon;
        themeToggleBtn.setAttribute('aria-label', 'Switch to Dark Theme');
        themeToggleBtn.setAttribute('title', 'Switch to Dark Theme');
    } else {
        document.body.classList.remove('light-theme');
        themeToggleBtn.innerHTML = SVGS.sun;
        themeToggleBtn.setAttribute('aria-label', 'Switch to Light Theme');
        themeToggleBtn.setAttribute('title', 'Switch to Light Theme');
    }
}

function toggleTheme() {
    playSynthSound('click');
    const isLight = document.body.classList.toggle('light-theme');
    if (isLight) {
        localStorage.setItem('theme', 'light');
        themeToggleBtn.innerHTML = SVGS.moon;
        themeToggleBtn.setAttribute('aria-label', 'Switch to Dark Theme');
        themeToggleBtn.setAttribute('title', 'Switch to Dark Theme');
    } else {
        localStorage.setItem('theme', 'dark');
        themeToggleBtn.innerHTML = SVGS.sun;
        themeToggleBtn.setAttribute('aria-label', 'Switch to Light Theme');
        themeToggleBtn.setAttribute('title', 'Switch to Light Theme');
    }
}

themeToggleBtn.addEventListener('click', toggleTheme);

// Setup Initial State on DOM Load
document.addEventListener('DOMContentLoaded', () => {
    playerPreview.innerHTML = SVGS.placeholder;
    cpuPreview.innerHTML = SVGS.placeholder;
    initTheme();
});
