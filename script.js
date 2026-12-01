// Функция открытия галереи факультета
function openGallery(house) {
    document.getElementById('houses-menu').style.display = 'none';
    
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

    document.getElementById('houses-menu').style.display = 'flex';
}

// Функция открытия карточки Гарри Поттера
function showHarryInfo() {
    document.getElementById('character-modal').classList.add('active');
}

// Функция закрытия карточки Гарри Поттера
function closeHarryInfo() {
    document.getElementById('character-modal').classList.remove('active');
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
const charModal = document.getElementById('character-modal');
if (charModal) {
    charModal.addEventListener('click', function(e) {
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
    if (e.target.id === 'char-image' || e.target.innerText === 'Закрыть карту' || e.target.alt === 'Гарри Поттер') {
        createSparks(e.clientX, e.clientY);
    }
});

// --- ГЕНЕРАТОР МАГИЧЕСКИХ ОГОНЬКОВ ---
function createMagicDust() {
    const dustContainer = document.getElementById('magic-dust');
    if (!dustContainer) return;
    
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

window.addEventListener('DOMContentLoaded', createMagicDust);

// --- УПРАВЛЕНИЕ МУЗЫКОЙ (С ПОДДЕРЖКОЙ MP3 И ВСТРОЕННЫМ СИНТЕЗАТОРОМ) ---
let isMusicPlaying = false;
let audioCtx = null;
let melodyTimer = null;
let noteIndex = 0;

// Мелодия в стиле темы Хедвиг (частота в Гц, длительность в мс)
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
    if (!audioCtx || freq === 0) return;
    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const overtone = audioCtx.createOscillator();
    const gain = audioCtx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);

    overtone.type = 'triangle';
    overtone.frequency.setValueAtTime(freq * 2, now);

    const overtoneGain = audioCtx.createGain();
    overtoneGain.gain.setValueAtTime(0.04, now);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.16, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + duration / 1000 + 0.35);

    osc.connect(gain);
    overtone.connect(overtoneGain);
    overtoneGain.connect(gain);
    gain.connect(audioCtx.destination);

    osc.start(now);
    overtone.start(now);
    osc.stop(now + duration / 1000 + 0.4);
    overtone.stop(now + duration / 1000 + 0.4);
}

function startSynthMusic() {
    if (!audioCtx) {
        const AudioContextClass = window.AudioContext || window.webkitAudioContext;
        audioCtx = new AudioContextClass();
    }
    if (audioCtx.state === 'suspended') {
        audioCtx.resume();
    }

    function step() {
        if (!isMusicPlaying) return;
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

function setMusicButtonState(playing) {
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

function toggleMusic() {
    const audio = document.getElementById('bg-music');

    if (!isMusicPlaying) {
        isMusicPlaying = true;
        setMusicButtonState(true);

        if (audio) {
            audio.play().catch(() => {
                // Если MP3-файл не найден или не загружен — запускаем встроенную мелодию
                startSynthMusic();
            });
        } else {
            startSynthMusic();
        }
    } else {
        isMusicPlaying = false;
        setMusicButtonState(false);

        if (audio && !audio.paused) {
            audio.pause();
        }
        stopSynthMusic();
    }
}

// --- ЛОГИКА МИНИ-ИГРЫ "ПОЙМАЙ СНИТЧ" ---
let snitchClicks = 0;
let snitchTimer = null;
let isGameRunning = false;

function startQuidditchGame() {
    document.getElementById('quidditch-game').classList.add('active');
    document.getElementById('snitch-score').innerText = '0';
    document.getElementById('victory-screen').classList.remove('active');
    document.getElementById('snitch').style.display = 'block';
    
    snitchClicks = 0;
    isGameRunning = true;
    
    moveSnitch();
    snitchTimer = setInterval(moveSnitch, 800); 
}

function moveSnitch() {
    if (!isGameRunning) return;
    
    const snitch = document.getElementById('snitch');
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
    document.getElementById('snitch-score').innerText = snitchClicks;
    moveSnitch();
    
    if (snitchClicks >= 10) {
        winGame();
    }
}

function winGame() {
    isGameRunning = false;
    clearInterval(snitchTimer);
    document.getElementById('snitch').style.display = 'none';
    document.getElementById('victory-screen').classList.add('active');
}

function exitQuidditchGame() {
    isGameRunning = false;
    clearInterval(snitchTimer);
    document.getElementById('quidditch-game').classList.remove('active');
    document.getElementById('victory-screen').classList.remove('active');
    document.getElementById('snitch').style.display = 'block';
}
