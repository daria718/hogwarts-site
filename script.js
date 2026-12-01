// Функция открытия галереи факультета
function openGallery(house) {
    const menu = document.getElementById('houses-menu');
    if (menu) {
        menu.style.display = 'none';
    }

    const galleries = document.querySelectorAll('.gallery-overlay');
    galleries.forEach(gallery => {
        gallery.classList.remove('active');
    });

    const targetGallery = document.getElementById(house + '-gallery');
    if (targetGallery) {
        targetGallery.classList.add('active');
    }
}

// Функция закрытия галереи
function closeGallery() {
    const galleries = document.querySelectorAll('.gallery-overlay');
    galleries.forEach(gallery => {
        gallery.classList.remove('active');
    });

    const menu = document.getElementById('houses-menu');
    if (menu) {
        menu.style.display = 'flex';
    }
}

// Функция открытия карточки Гарри Поттера
function showHarryInfo() {
    const modal = document.getElementById('character-modal');
    if (modal) {
        modal.classList.add('active');
    }
}

// Функция закрытия карточки Гарри Поттера
function closeHarryInfo() {
    const modal = document.getElementById('character-modal');
    if (modal) {
        modal.classList.remove('active');
    }
}

// Закрытие галереи при клике на темный фон
document.querySelectorAll('.gallery-overlay').forEach(overlay => {
    overlay.addEventListener('click', function(e) {
        if (e.target === this) {
            closeGallery();
        }
    });
});

// Закрытие карточки персонажа при клике на темный фон
const characterModal = document.getElementById('character-modal');
if (characterModal) {
    characterModal.addEventListener('click', function(e) {
        if (e.target === this) {
            closeHarryInfo();
        }
    });
}

// --- МАГИЧЕСКИЙ ФЕЙЕРВЕРК ---
function createSparks(x, y) {
    const colors = ['#ffdf00', '#ff0000', '#00ff00', '#0000ff', '#ff00ff'];

    for (let i = 0; i < 30; i++) {
        const spark = document.createElement('div');
        spark.classList.add('spark');

        spark.style.left = x + 'px';
        spark.style.top = y + 'px';

        const color = colors[Math.floor(Math.random() * colors.length)];
        spark.style.backgroundColor = color;
        spark.style.boxShadow = `0 0 10px ${color}, 0 0 20px ${color}`;

        const tx = (Math.random() - 0.5) * 300;
        const ty = (Math.random() - 0.5) * 300;

        spark.style.setProperty('--tx', `${tx}px`);
        spark.style.setProperty('--ty', `${ty}px`);

        document.body.appendChild(spark);

        setTimeout(() => {
            spark.remove();
        }, 800);
    }
}

document.addEventListener('click', function(e) {
    if (
        e.target &&
        (e.target.id === 'char-image' ||
            e.target.innerText === 'Закрыть карту' ||
            e.target.alt === 'Гарри Поттер')
    ) {
        createSparks(e.clientX, e.clientY);
    }
});

// --- ГЕНЕРАТОР МАГИЧЕСКИХ ОГОНЬКОВ ---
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

// --- МУЗЫКА И ЗВУКОВЫЕ ЭФФЕКТЫ (WEB AUDIO API) ---
let isMusicPlaying = false;
let audioCtx = null;
let melodyTimer = null;
let noteIndex = 0;

function ensureAudioContext() {
    if (!audioCtx) {
        const AudioContextClass = window.AudioContext || window.webkitAudioContext;
        if (!AudioContextClass) return null;
        audioCtx = new AudioContextClass();
    }
    if (audioCtx.state === 'suspended') {
        audioCtx.resume().catch(() => {});
    }
    return audioCtx;
}

// Мелодия в стиле темы Хедвиг: [частота в Гц, длительность в мс]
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

function playCelestaNote(freq, duration) {
    const ctx = ensureAudioContext();
    if (!ctx || ctx.state !== 'running' || freq === 0) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.25, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration / 1000 + 0.35);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + duration / 1000 + 0.4);
}

async function startSynthMusic() {
    if (melodyTimer) return;
    const ctx = ensureAudioContext();
    if (!ctx) return;

    if (ctx.state === 'suspended') {
        await ctx.resume();
    }

    function step() {
        if (!isMusicPlaying) {
            melodyTimer = null;
            return;
        }
        const [freq, dur] = hedwigMelody[noteIndex];
        playCelestaNote(freq, dur);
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
        btn.style.color = "#fff";
        btn.style.borderColor = "#fff";
    } else {
        btn.innerHTML = "🎵 Включить музыку";
        btn.style.color = "#d4af37";
        btn.style.borderColor = "#d4af37";
    }
}

async function toggleMusic(e) {
    if (e) {
        e.preventDefault();
        e.stopPropagation();
    }

    if (!isMusicPlaying) {
        isMusicPlaying = true;
        updateMusicButton(true);
        try {
            await startSynthMusic();
        } catch (err) {
            console.warn('Ошибка запуска синтезатора:', err);
        }
    } else {
        isMusicPlaying = false;
        updateMusicButton(false);
        stopSynthMusic();
    }
}

// Звук выхода на поле для Квиддича
function playQuidditchStartSound() {
    const ctx = ensureAudioContext();
    if (!ctx || ctx.state !== 'running') return;

    const now = ctx.currentTime;
    const notes = [392.00, 523.25, 659.25];
    notes.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        const t = now + idx * 0.08;

        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, t);

        gain.gain.setValueAtTime(0.001, t);
        gain.gain.linearRampToValueAtTime(0.18, t + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.22);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start(t);
        osc.stop(t + 0.24);
    });
}

// Звук поимки снитча (тон растёт с каждым попаданием)
function playSnitchCatchSound(comboCount) {
    const ctx = ensureAudioContext();
    if (!ctx || ctx.state !== 'running') return;

    const now = ctx.currentTime;
    const baseFreq = 587.33 * Math.pow(1.05, Math.max(0, comboCount - 1));

    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const gain = ctx.createGain();

    osc1.type = 'sine';
    osc2.type = 'triangle';

    osc1.frequency.setValueAtTime(baseFreq, now);
    osc1.frequency.exponentialRampToValueAtTime(baseFreq * 1.25, now + 0.14);

    osc2.frequency.setValueAtTime(baseFreq * 1.5, now);
    osc2.frequency.exponentialRampToValueAtTime(baseFreq * 2, now + 0.14);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.22, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.25);

    osc1.connect(gain);
    osc2.connect(gain);
    gain.connect(ctx.destination);

    osc1.start(now);
    osc2.start(now);
    osc1.stop(now + 0.27);
    osc2.stop(now + 0.27);
}

// Звук победы при поимке 10 снитчей
function playQuidditchWinSound() {
    const ctx = ensureAudioContext();
    if (!ctx || ctx.state !== 'running') return;

    const now = ctx.currentTime;
    const fanfare = [
        { freq: 523.25, delay: 0.00, dur: 0.18 },
        { freq: 659.25, delay: 0.14, dur: 0.18 },
        { freq: 783.99, delay: 0.28, dur: 0.22 },
        { freq: 1046.50, delay: 0.45, dur: 0.55 }
    ];

    fanfare.forEach(item => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        const startAt = now + item.delay;

        osc.type = 'triangle';
        osc.frequency.setValueAtTime(item.freq, startAt);

        gain.gain.setValueAtTime(0.001, startAt);
        gain.gain.linearRampToValueAtTime(0.24, startAt + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0001, startAt + item.dur + 0.25);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start(startAt);
        osc.stop(startAt + item.dur + 0.3);
    });
}

function bindMusicButton() {
    const musicBtn = document.getElementById('music-btn');
    if (musicBtn && !musicBtn.dataset.bound) {
        musicBtn.dataset.bound = 'true';
        musicBtn.addEventListener('click', toggleMusic);
    }
}

bindMusicButton();
window.addEventListener('DOMContentLoaded', () => {
    createMagicDust();
    bindMusicButton();
});

// --- ЛОГИКА МИНИ-ИГРЫ "ПОЙМАЙ СНИТЧ" ---
let snitchClicks = 0;
let snitchTimer = null;
let isGameRunning = false;

function startQuidditchGame() {
    const gameScreen = document.getElementById('quidditch-game');
    const scoreEl = document.getElementById('snitch-score');
    const victoryScreen = document.getElementById('victory-screen');
    const snitchEl = document.getElementById('snitch');

    if (gameScreen) gameScreen.classList.add('active');
    if (scoreEl) scoreEl.innerText = '0';
    if (victoryScreen) victoryScreen.classList.remove('active');
    if (snitchEl) snitchEl.style.display = 'block';

    snitchClicks = 0;
    isGameRunning = true;

    playQuidditchStartSound();
    moveSnitch();
    clearInterval(snitchTimer);
    snitchTimer = setInterval(moveSnitch, 800);
}

function moveSnitch() {
    if (!isGameRunning) return;

    const snitch = document.getElementById('snitch');
    if (!snitch) return;

    const maxX = Math.max(0, window.innerWidth - 150);
    const maxY = Math.max(0, window.innerHeight - 150);

    const randomX = Math.random() * maxX;
    const randomY = Math.random() * maxY;

    snitch.style.left = randomX + 'px';
    snitch.style.top = randomY + 'px';

    const randomRotate = (Math.random() - 0.5) * 45;
    snitch.style.transform = `rotate(${randomRotate}deg)`;
}

function catchSnitch() {
    if (!isGameRunning) return;

    snitchClicks++;
    const scoreEl = document.getElementById('snitch-score');
    if (scoreEl) {
        scoreEl.innerText = snitchClicks;
    }

    if (snitchClicks >= 10) {
        playQuidditchWinSound();
        winGame();
    } else {
        playSnitchCatchSound(snitchClicks);
        moveSnitch();
    }
}

function winGame() {
    isGameRunning = false;
    clearInterval(snitchTimer);
    snitchTimer = null;

    const snitchEl = document.getElementById('snitch');
    const victoryScreen = document.getElementById('victory-screen');

    if (snitchEl) snitchEl.style.display = 'none';
    if (victoryScreen) victoryScreen.classList.add('active');
}

function exitQuidditchGame() {
    isGameRunning = false;
    clearInterval(snitchTimer);
    snitchTimer = null;

    const gameScreen = document.getElementById('quidditch-game');
    const victoryScreen = document.getElementById('victory-screen');
    const snitchEl = document.getElementById('snitch');

    if (gameScreen) gameScreen.classList.remove('active');
    if (victoryScreen) victoryScreen.classList.remove('active');
    if (snitchEl) snitchEl.style.display = 'block';
}
