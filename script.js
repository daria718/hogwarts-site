// --- ГЛАВНЫЕ ФУНКЦИИ ---
function openGallery(house) {
    const menu = document.getElementById('houses-menu');
    if (menu) menu.style.display = 'none';

    const galleries = document.querySelectorAll('.gallery-overlay');
    galleries.forEach(gallery => gallery.classList.remove('active'));

    const targetGallery = document.getElementById(house + '-gallery');
    if (targetGallery) targetGallery.classList.add('active');
}

function closeGallery() {
    const galleries = document.querySelectorAll('.gallery-overlay');
    galleries.forEach(gallery => gallery.classList.remove('active'));

    const menu = document.getElementById('houses-menu');
    if (menu) menu.style.display = 'flex';
}

document.querySelectorAll('.gallery-overlay').forEach(overlay => {
    overlay.addEventListener('click', function(e) {
        if (e.target === this) closeGallery();
    });
});

// --- КАРТОЧКИ ПЕРСОНАЖЕЙ ---
function toggleModal(id, show) {
    const modal = document.getElementById(id);
    if (modal) {
        if (show) modal.classList.add('active');
        else modal.classList.remove('active');
    }
}

function showHarryInfo() { toggleModal('character-modal', true); }
function closeHarryInfo() { toggleModal('character-modal', false); }
function showRonInfo() { toggleModal('ron-modal', true); }
function closeRonInfo() { toggleModal('ron-modal', false); }
function showHermioneInfo() { toggleModal('hermione-modal', true); }
function closeHermioneInfo() { toggleModal('hermione-modal', false); }
function showSnapeInfo() { toggleModal('snape-modal', true); }
function closeSnapeInfo() { toggleModal('snape-modal', false); }
function showDracoInfo() { toggleModal('draco-modal', true); }
function closeDracoInfo() { toggleModal('draco-modal', false); }
function showRegulusInfo() { toggleModal('regulus-modal', true); }
function closeRegulusInfo() { toggleModal('regulus-modal', false); }
function showLunaInfo() { toggleModal('luna-modal', true); }
function closeLunaInfo() { toggleModal('luna-modal', false); }
function showFlitwickInfo() { toggleModal('flitwick-modal', true); }
function closeFlitwickInfo() { toggleModal('flitwick-modal', false); }
function showChoInfo() { toggleModal('cho-modal', true); }
function closeChoInfo() { toggleModal('cho-modal', false); }
function showCedricInfo() { toggleModal('cedric-modal', true); createSparks(window.innerWidth / 2, window.innerHeight / 2); }
function closeCedricInfo() { toggleModal('cedric-modal', false); }
function showSproutInfo() { toggleModal('sprout-modal', true); createSparks(window.innerWidth / 2, window.innerHeight / 2); }
function closeSproutInfo() { toggleModal('sprout-modal', false); }
function showNewtInfo() { toggleModal('newt-modal', true); createSparks(window.innerWidth / 2, window.innerHeight / 2); }
function closeNewtInfo() { toggleModal('newt-modal', false); }

document.querySelectorAll('.character-modal').forEach(modal => {
    modal.addEventListener('click', function(e) {
        if (e.target === this) this.classList.remove('active');
    });
});

// --- МАГИЧЕСКИЕ ОГОНЬКИ ---
function createMagicDust() {
    const dustContainer = document.getElementById('magic-dust');
    if (!dustContainer) return;

    dustContainer.innerHTML = '';
    for (let i = 0; i < 40; i++) {
        const particle = document.createElement('div');
        particle.classList.add('dust-particle');
        const size = Math.random() * 5 + 3;
        particle.style.width = size + 'px';
        particle.style.height = size + 'px';
        particle.style.left = Math.random() * 100 + 'vw';
        particle.style.animationDelay = Math.random() * 10 + 's';
        particle.style.animationDuration = (Math.random() * 12 + 8) + 's';
        dustContainer.appendChild(particle);
    }
}

// --- МУЗЫКА ---
let isMusicPlaying = false;
let audioCtx = null;
let melodyTimer = null;
let noteIndex = 0;

async function ensureAudioContext() {
    if (!audioCtx) {
        const AudioContextClass = window.AudioContext || window.webkitAudioContext;
        if (!AudioContextClass) return null;
        audioCtx = new AudioContextClass();
    }
    if (audioCtx.state === 'suspended') {
        try { await audioCtx.resume(); } catch (err) { }
    }
    return audioCtx;
}

const hedwigMelody = [
    [493.88, 350], [659.25, 520], [783.99, 200], [739.99, 350],
    [659.25, 700], [987.77, 350], [880.00, 950], [739.99, 950],
    [659.25, 520], [783.99, 200], [739.99, 350], [587.33, 700],
    [698.46, 350], [493.88, 1050], [0, 350],
    [493.88, 350], [659.25, 520], [783.99, 200], [739.99, 350],
    [659.25, 700], [987.77, 350], [1174.66, 700], [1108.73, 350],
    [1046.50, 700], [830.61, 350], [1046.50, 520], [987.77, 200],
    [932.33, 350], [466.16, 700], [783.99, 350], [659.25, 1050], [0, 500]
];

function playTone(freq, durationSec, type = 'triangle', volume = 0.25, delaySec = 0) {
    if (!audioCtx || freq === 0) return;
    const startAt = audioCtx.currentTime + delaySec;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, startAt);
    gain.gain.setValueAtTime(0.0001, startAt);
    gain.gain.linearRampToValueAtTime(volume, startAt + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, startAt + durationSec);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(startAt);
    osc.stop(startAt + durationSec + 0.02);
}

async function startSynthMusic() {
    if (melodyTimer) return;
    const ctx = await ensureAudioContext();
    if (!ctx) return;
    function step() {
        if (!isMusicPlaying) { melodyTimer = null; return; }
        const [freq, dur] = hedwigMelody[noteIndex];
        if (freq > 0) playTone(freq, dur / 1000 + 0.2, 'sine', 0.3, 0);
        noteIndex = (noteIndex + 1) % hedwigMelody.length;
        melodyTimer = setTimeout(step, dur);
    }
    step();
}

function stopSynthMusic() {
    clearTimeout(melodyTimer);
    melodyTimer = null;
}

function updateMusicButton(playing) {
    const btn = document.getElementById('music-btn');
    if (!btn) return;
    if (playing) {
        btn.innerHTML = "🔇 Выключить музыку";
        btn.style.color = "#fff"; btn.style.borderColor = "#fff";
    } else {
        btn.innerHTML = "🎵 Включить музыку";
        btn.style.color = "#d4af37"; btn.style.borderColor = "#d4af37";
    }
}

async function toggleMusic(e) {
    if (e) { e.preventDefault(); e.stopPropagation(); }
    if (!isMusicPlaying) {
        isMusicPlaying = true; updateMusicButton(true); await startSynthMusic();
    } else {
        isMusicPlaying = false; updateMusicButton(false); stopSynthMusic();
    }
}

function bindMusicButton() {
    const musicBtn = document.getElementById('music-btn');
    if (musicBtn && !musicBtn.dataset.bound) {
        musicBtn.dataset.bound = 'true';
        musicBtn.addEventListener('click', toggleMusic);
    }
}

// --- КВИДДИЧ ---
let snitchClicks = 0;
let snitchTimer = null;
let isGameRunning = false;

async function playQuidditchStartSound() {
    const ctx = await ensureAudioContext(); if (!ctx) return;
    playTone(392.00, 0.16, 'triangle', 0.25, 0); playTone(523.25, 0.16, 'triangle', 0.25, 0.09); playTone(659.25, 0.26, 'triangle', 0.28, 0.18);
}

async function playSnitchCatchSound(comboCount) {
    const ctx = await ensureAudioContext(); if (!ctx) return;
    const baseFreq = 587.33 * Math.pow(1.06, Math.max(0, comboCount - 1));
    playTone(baseFreq, 0.14, 'sine', 0.32, 0); playTone(baseFreq * 1.5, 0.18, 'triangle', 0.24, 0.05);
}

async function playQuidditchWinSound() {
    const ctx = await ensureAudioContext(); if (!ctx) return;
    playTone(523.25, 0.18, 'triangle', 0.28, 0); playTone(659.25, 0.18, 'triangle', 0.28, 0.14); playTone(783.99, 0.22, 'triangle', 0.3, 0.28); playTone(1046.50, 0.55, 'triangle', 0.34, 0.45);
}

async function startQuidditchGame() {
    const gameScreen = document.getElementById('quidditch-game');
    const scoreEl = document.getElementById('snitch-score');
    const victoryScreen = document.getElementById('victory-screen');
    const snitchEl = document.getElementById('snitch');

    if (gameScreen) gameScreen.classList.add('active');
    if (scoreEl) scoreEl.innerText = '0';
    if (victoryScreen) victoryScreen.classList.remove('active');
    if (snitchEl) snitchEl.style.display = 'block';

    snitchClicks = 0; isGameRunning = true;
    await playQuidditchStartSound();
    moveSnitch();
    clearInterval(snitchTimer);
    snitchTimer = setInterval(moveSnitch, 800);
}

function moveSnitch() {
    if (!isGameRunning) return;
    const snitch = document.getElementById('snitch'); if (!snitch) return;
    const maxX = Math.max(0, window.innerWidth - 150);
    const maxY = Math.max(0, window.innerHeight - 150);
    snitch.style.left = (Math.random() * maxX) + 'px';
    snitch.style.top = (Math.random() * maxY) + 'px';
    snitch.style.transform = `rotate(${(Math.random() - 0.5) * 45}deg)`;
}

async function catchSnitch() {
    if (!isGameRunning) return;
    snitchClicks++;
    const scoreEl = document.getElementById('snitch-score');
    if (scoreEl) scoreEl.innerText = snitchClicks;

    if (snitchClicks >= 10) {
        await playQuidditchWinSound();
        winGame();
    } else {
        await playSnitchCatchSound(snitchClicks);
        moveSnitch();
    }
}

function winGame() {
    isGameRunning = false; clearInterval(snitchTimer); snitchTimer = null;
    const snitchEl = document.getElementById('snitch');
    const victoryScreen = document.getElementById('victory-screen');
    if (snitchEl) snitchEl.style.display = 'none';
    if (victoryScreen) victoryScreen.classList.add('active');
}

function exitQuidditchGame() {
    isGameRunning = false; clearInterval(snitchTimer); snitchTimer = null;
    const gameScreen = document.getElementById('quidditch-game');
    const victoryScreen = document.getElementById('victory-screen');
    const snitchEl = document.getElementById('snitch');
    if (gameScreen) gameScreen.classList.remove('active');
    if (victoryScreen) victoryScreen.classList.remove('active');
    if (snitchEl) snitchEl.style.display = 'block';
}

// --- МЕНЮ ИГР ---
function openGamesMenu() {
    const menu = document.getElementById('games-menu-screen');
    if (menu) menu.classList.add('active');
    createMenuCandles();
}
function closeGamesMenu() {
    const menu = document.getElementById('games-menu-screen');
    if (menu) menu.classList.remove('active');
}

function createMenuCandles() {
    const container = document.getElementById('menu-candles-container');
    if (!container) return;
    container.innerHTML = '';
    for (let i = 0; i < 24; i++) {
        const candle = document.createElement('div');
        candle.classList.add('menu-candle');
        let leftPos = (Math.random() > 0.5) ? (Math.random() * 20 + 5) : (Math.random() * 20 + 75);
        candle.style.left = leftPos + '%';
        candle.style.top = (Math.random() * 85 + 5) + '%';
        candle.style.transform = `scale(${Math.random() * 0.6 + 0.6})`;
        candle.style.animationDelay = Math.random() * 4 + 's';
        candle.style.animationDuration = (Math.random() * 3 + 3) + 's';
        container.appendChild(candle);
    }
}

// --- КАРТА ЗАМКА (снег и волк) ---
let animationTimeout;
let isMapOpen = false; 

function openCastleMap() {
    const mapScreen = document.getElementById('castle-map-screen');
    if (mapScreen) mapScreen.classList.add('active');
    
    createCastleSnow(); // Запуск снега
    isMapOpen = true;
    startMapAnimation(); // Запуск волка
}

function closeCastleMap() {
    const mapScreen = document.getElementById('castle-map-screen');
    if (mapScreen) mapScreen.classList.remove('active');
    
    isMapOpen = false;
    clearTimeout(animationTimeout); 
    
    const wolf = document.getElementById('wolf-gif');
    if (wolf) {
        wolf.classList.remove('wolf-running');
        wolf.style.display = 'none';
    }
}

function startMapAnimation() {
    if (!isMapOpen) return;
    const wolf = document.getElementById('wolf-gif');
    if (!wolf) return;

    wolf.classList.add('wolf-running');
    wolf.style.display = 'block';

    animationTimeout = setTimeout(() => {
        if (!isMapOpen) return;
        wolf.classList.remove('wolf-running');
        wolf.style.display = 'none';
        setTimeout(() => { startMapAnimation(); }, 2000); 
    }, 8000); 
}

function createCastleSnow() {
    const container = document.getElementById('snow-container-castle');
    if (!container) return;
    container.innerHTML = '';
    for (let i = 0; i < 70; i++) {
        const snowflake = document.createElement('div');
        snowflake.classList.add('snowflake');
        const size = Math.random() * 4 + 2;
        snowflake.style.width = size + 'px';
        snowflake.style.height = size + 'px';
        snowflake.style.left = Math.random() * 100 + 'vw';
        snowflake.style.animationDuration = (Math.random() * 6 + 4) + 's';
        snowflake.style.animationDelay = Math.random() * 5 + 's';
        snowflake.style.opacity = Math.random() * 0.5 + 0.3;
        container.appendChild(snowflake);
    }
}

// --- КАРТА ХОГСМИДА ---
function openHogsmeadeMap() {
    const screen = document.getElementById('hogsmeade-screen');
    if (screen) screen.classList.add('active');
    createHogsmeadeSnow();
}
function closeHogsmeadeMap() {
    const screen = document.getElementById('hogsmeade-screen');
    if (screen) screen.classList.remove('active');
}

function createHogsmeadeSnow() {
    const container = document.getElementById('snow-container');
    if (!container) return;
    container.innerHTML = '';
    for (let i = 0; i < 70; i++) {
        const snowflake = document.createElement('div');
        snowflake.classList.add('snowflake');
        const size = Math.random() * 4 + 2;
        snowflake.style.width = size + 'px';
        snowflake.style.height = size + 'px';
        snowflake.style.left = Math.random() * 100 + 'vw';
        snowflake.style.animationDuration = (Math.random() * 6 + 4) + 's';
        snowflake.style.animationDelay = Math.random() * 5 + 's';
        snowflake.style.opacity = Math.random() * 0.5 + 0.3;
        container.appendChild(snowflake);
    }
}

// --- ЗАГЛУШКА ДЛЯ ЗЕЛЬЕВАРЕНИЯ ---
function startPotionGame() {
    alert("Зельеварение скоро появится! (Игра в разработке)");
}

// --- ИНИЦИАЛИЗАЦИЯ ---
window.addEventListener('DOMContentLoaded', () => {
    createMagicDust();
    bindMusicButton();
});
