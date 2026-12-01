// Функция открытия галереи факультета
function openGallery(house) {
    // Скрываем меню с кнопками
    const menu = document.getElementById('houses-menu');
    if (menu) {
        menu.style.display = 'none';
    }

    // Убираем класс 'active' у всех галерей
    const galleries = document.querySelectorAll('.gallery-overlay');
    galleries.forEach(gallery => {
        gallery.classList.remove('active');
    });

    // Показываем нужную галерею
    const targetGallery = document.getElementById(house + '-gallery');
    if (targetGallery) {
        targetGallery.classList.add('active');
    }
}

// Функция закрытия галереи
function closeGallery() {
    // Скрываем все галереи
    const galleries = document.querySelectorAll('.gallery-overlay');
    galleries.forEach(gallery => {
        gallery.classList.remove('active');
    });

    // Возвращаем меню с кнопками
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

    // Создаем 30 искр
    for (let i = 0; i < 30; i++) {
        const spark = document.createElement('div');
        spark.classList.add('spark');

        // Позиция появления (там, где кликнули)
        spark.style.left = x + 'px';
        spark.style.top = y + 'px';

        // Случайный цвет
        const color = colors[Math.floor(Math.random() * colors.length)];
        spark.style.backgroundColor = color;
        spark.style.boxShadow = `0 0 10px ${color}, 0 0 20px ${color}`;

        // Случайное направление разлета (от -150px до +150px по X и Y)
        const tx = (Math.random() - 0.5) * 300;
        const ty = (Math.random() - 0.5) * 300;

        spark.style.setProperty('--tx', `${tx}px`);
        spark.style.setProperty('--ty', `${ty}px`);

        document.body.appendChild(spark);

        // Удаляем искру через 0.8 секунды (когда анимация закончится)
        setTimeout(() => {
            spark.remove();
        }, 800);
    }
}

// Отслеживаем клики по карточке Гарри и кнопке закрытия
document.addEventListener('click', function(e) {
    if (e.target.id === 'char-image' || e.target.innerText === 'Закрыть карту' || e.target.alt === 'Гарри Поттер') {
        createSparks(e.clientX, e.clientY);
    }
});

// --- ГЕНЕРАТОР МАГИЧЕСКИХ ОГОНЬКОВ ---
function createMagicDust() {
    const dustContainer = document.getElementById('magic-dust');
    if (!dustContainer) return;

    // Создаем 40 огоньков
    for (let i = 0; i < 40; i++) {
        const particle = document.createElement('div');
        particle.classList.add('dust-particle');

        // Случайный размер от 3 до 8 пикселей
        const size = Math.random() * 5 + 3;
        particle.style.width = size + 'px';
        particle.style.height = size + 'px';

        // Случайная позиция по горизонтали
        particle.style.left = Math.random() * 100 + 'vw';

        // Случайная задержка старта
        particle.style.animationDelay = Math.random() * 10 + 's';

        // Случайная скорость полета (от 8 до 20 секунд на один пролет)
        particle.style.animationDuration = (Math.random() * 12 + 8) + 's';

        dustContainer.appendChild(particle);
    }
}

window.addEventListener('DOMContentLoaded', createMagicDust);

// --- УПРАВЛЕНИЕ МУЗЫКОЙ (БЕЗ AbortError + ЗАПАСНОЙ СИНТЕЗАТОР) ---
let isMusicPlaying = false;
let playPromise = null;
let audioCtx = null;
let melodyTimer = null;
let noteIndex = 0;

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
    if (!audioCtx || freq === 0) return;

    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const overtone = audioCtx.createOscillator();
    const overtoneGain = audioCtx.createGain();
    const gain = audioCtx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);

    overtone.type = 'triangle';
    overtone.frequency.setValueAtTime(freq * 2, now);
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
    if (melodyTimer) return;

    if (!audioCtx) {
        const AudioContextClass = window.AudioContext || window.webkitAudioContext;
        if (!AudioContextClass) return;
        audioCtx = new AudioContextClass();
    }

    if (audioCtx.state === 'suspended') {
        audioCtx.resume();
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

function toggleMusic() {
    const audio = document.getElementById('bg-music');

    if (!isMusicPlaying) {
        isMusicPlaying = true;
        updateMusicButton(true);

        const hasAudioSource = audio && (audio.getAttribute('src') || audio.querySelector('source'));
        if (hasAudioSource) {
            playPromise = audio.play();
            if (playPromise && typeof playPromise.then === 'function') {
                playPromise
                    .then(() => {
                        playPromise = null;
                    })
                    .catch((err) => {
                        playPromise = null;
                        // Если файл не загрузился (например, 404), включаем встроенную мелодию
                        if (err.name !== 'AbortError' && isMusicPlaying) {
                            startSynthMusic();
                        }
                    });
            }
        } else {
            startSynthMusic();
        }
    } else {
        isMusicPlaying = false;
        updateMusicButton(false);
        stopSynthMusic();

        if (audio) {
            if (playPromise && typeof playPromise.then === 'function') {
                playPromise
                    .then(() => {
                        playPromise = null;
                        if (!isMusicPlaying) {
                            audio.pause();
                        }
                    })
                    .catch(() => {
                        playPromise = null;
                    });
            } else if (!audio.paused) {
                audio.pause();
            }
        }
    }
}

// --- ЛОГИКА МИНИ-ИГРЫ "ПОЙМАЙ СНИТЧ" ---
let snitchClicks = 0;
let snitchTimer = null;
let isGameRunning = false;

// Запуск игры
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

    moveSnitch();
    clearInterval(snitchTimer);
    snitchTimer = setInterval(moveSnitch, 800);
}

// Движение снитча (появление в случайном месте)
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

// Клик по снитчу
function catchSnitch() {
    if (!isGameRunning) return;

    snitchClicks++;
    const scoreEl = document.getElementById('snitch-score');
    if (scoreEl) {
        scoreEl.innerText = snitchClicks;
    }

    moveSnitch();

    if (snitchClicks >= 10) {
        winGame();
    }
}

// Победа
function winGame() {
    isGameRunning = false;
    clearInterval(snitchTimer);
    snitchTimer = null;

    const snitchEl = document.getElementById('snitch');
    const victoryScreen = document.getElementById('victory-screen');

    if (snitchEl) snitchEl.style.display = 'none';
    if (victoryScreen) victoryScreen.classList.add('active');
}

// Выход из игры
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
