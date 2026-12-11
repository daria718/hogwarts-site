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

async function ensureAudioContext() {
    if (!audioCtx) {
        const AudioContextClass = window.AudioContext || window.webkitAudioContext;
        if (!AudioContextClass) return null;
        audioCtx = new AudioContextClass();
    }
    if (audioCtx.state === 'suspended') {
        try {
            await audioCtx.resume();
        } catch (err) {
            console.warn('Не удалось разблокировать AudioContext:', err);
        }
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
        if (!isMusicPlaying) {
            melodyTimer = null;
            return;
        }
        const [freq, dur] = hedwigMelody[noteIndex];
        if (freq > 0) {
            playTone(freq, dur / 1000 + 0.2, 'sine', 0.3, 0);
        }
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
        await startSynthMusic();
    } else {
        isMusicPlaying = false;
        updateMusicButton(false);
        stopSynthMusic();
    }
}

// Звуки для мини-игры Квиддич
async function playQuidditchStartSound() {
    const ctx = await ensureAudioContext();
    if (!ctx) return;

    playTone(392.00, 0.16, 'triangle', 0.25, 0);
    playTone(523.25, 0.16, 'triangle', 0.25, 0.09);
    playTone(659.25, 0.26, 'triangle', 0.28, 0.18);
}

async function playSnitchCatchSound(comboCount) {
    const ctx = await ensureAudioContext();
    if (!ctx) return;

    const baseFreq = 587.33 * Math.pow(1.06, Math.max(0, comboCount - 1));
    playTone(baseFreq, 0.14, 'sine', 0.32, 0);
    playTone(baseFreq * 1.5, 0.18, 'triangle', 0.24, 0.05);
}

async function playQuidditchWinSound() {
    const ctx = await ensureAudioContext();
    if (!ctx) return;

    playTone(523.25, 0.18, 'triangle', 0.28, 0);
    playTone(659.25, 0.18, 'triangle', 0.28, 0.14);
    playTone(783.99, 0.22, 'triangle', 0.3, 0.28);
    playTone(1046.50, 0.55, 'triangle', 0.34, 0.45);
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

async function startQuidditchGame() {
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

    await playQuidditchStartSound();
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

async function catchSnitch() {
    if (!isGameRunning) return;

    snitchClicks++;
    const scoreEl = document.getElementById('snitch-score');
    if (scoreEl) {
        scoreEl.innerText = snitchClicks;
    }

    if (snitchClicks >= 10) {
        await playQuidditchWinSound();
        winGame();
    } else {
        await playSnitchCatchSound(snitchClicks);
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
// --- ЛОГИКА МЕНЮ ИГР ---

function openGamesMenu() {
    document.getElementById('games-menu-screen').classList.add('active');
}

function closeGamesMenu() {
    document.getElementById('games-menu-screen').classList.remove('active');
}
// --- ГЕНЕРАТОР ПАРЯЩИХ СВЕЧЕЙ В МЕНЮ ИГР (ТОЛЬКО ПО КРАЯМ) ---
function createMenuCandles() {
    const container = document.getElementById('menu-candles-container');
    if (!container) return;

    // Очищаем старые свечи, чтобы они не дублировались
    container.innerHTML = '';

    const numberOfCandles = 24; // Количество свечей (по 12 с каждой стороны)

    for (let i = 0; i < numberOfCandles; i++) {
        const candle = document.createElement('div');
        candle.classList.add('menu-candle');

        // Случайная позиция по горизонтали (только левая или правая сторона)
        let leftPos;
        if (Math.random() > 0.5) {
            // Левая сторона (от 5% до 25% ширины экрана)
            leftPos = Math.random() * 20 + 5; 
        } else {
            // Правая сторона (от 75% до 95% ширины экрана)
            leftPos = Math.random() * 20 + 75; 
        }
        
        // Случайная высота (от 5% до 90% высоты экрана)
        const topPos = Math.random() * 85 + 5; 

        // Случайный размер (эффект глубины: одни ближе, другие дальше)
        const scale = Math.random() * 0.6 + 0.6; // от 0.6 до 1.2

        candle.style.left = leftPos + '%';
        candle.style.top = topPos + '%';
        candle.style.transform = `scale(${scale})`;

        // Случайная задержка анимации, чтобы они парили не синхронно
        candle.style.animationDelay = Math.random() * 4 + 's';
        candle.style.animationDuration = (Math.random() * 3 + 3) + 's';

        container.appendChild(candle);
    }
}
// Переопределяем функцию открытия меню, чтобы она вызывала генератор свечей
const originalOpenGamesMenu = openGamesMenu;
openGamesMenu = function() {
    originalOpenGamesMenu(); // Вызываем старую функцию (показывает меню)
    createMenuCandles();     // И добавляем свечи
};
// --- ФУНКЦИИ ДЛЯ КАРТОЧКИ РОНА ---
function showRonInfo() {
    const modal = document.getElementById('ron-modal');
    if (modal) {
        modal.classList.add('active');
    }
}

function closeRonInfo() {
    const modal = document.getElementById('ron-modal');
    if (modal) {
        modal.classList.remove('active');
    }
}

// Закрытие при клике на темный фон
const ronModal = document.getElementById('ron-modal');
if (ronModal) {
    ronModal.addEventListener('click', function(e) {
        if (e.target === this) {
            closeRonInfo();
        }
    });
}
// --- ФУНКЦИИ ДЛЯ КАРТОЧКИ ГЕРМИОНЫ ---
function showHermioneInfo() {
    const modal = document.getElementById('hermione-modal');
    if (modal) {
        modal.classList.add('active');
    }
}

function closeHermioneInfo() {
    const modal = document.getElementById('hermione-modal');
    if (modal) {
        modal.classList.remove('active');
    }
}

// Закрытие при клике на темный фон
const hermioneModal = document.getElementById('hermione-modal');
if (hermioneModal) {
    hermioneModal.addEventListener('click', function(e) {
        if (e.target === this) {
            closeHermioneInfo();
        }
    });
}
// --- ФУНКЦИИ ДЛЯ КАРТОЧКИ СНЕЙПА ---
function showSnapeInfo() {
    const modal = document.getElementById('snape-modal');
    if (modal) {
        modal.classList.add('active');
    }
}

function closeSnapeInfo() {
    const modal = document.getElementById('snape-modal');
    if (modal) {
        modal.classList.remove('active');
    }
}

// Закрытие при клике на темный фон
const snapeModal = document.getElementById('snape-modal');
if (snapeModal) {
    snapeModal.addEventListener('click', function(e) {
        if (e.target === this) {
            closeSnapeInfo();
        }
    });
}
// --- ФУНКЦИИ ДЛЯ КАРТОЧКИ ДРАКО ---
function showDracoInfo() {
    const modal = document.getElementById('draco-modal');
    if (modal) {
        modal.classList.add('active');
    }
}

function closeDracoInfo() {
    const modal = document.getElementById('draco-modal');
    if (modal) {
        modal.classList.remove('active');
    }
}

// Закрытие при клике на темный фон
const dracoModal = document.getElementById('draco-modal');
if (dracoModal) {
    dracoModal.addEventListener('click', function(e) {
        if (e.target === this) {
            closeDracoInfo();
        }
    });
}
// --- ФУНКЦИИ ДЛЯ КАРТОЧКИ РЕГУЛУСА ---
function showRegulusInfo() {
    const modal = document.getElementById('regulus-modal');
    if (modal) {
        modal.classList.add('active');
    }
}

function closeRegulusInfo() {
    const modal = document.getElementById('regulus-modal');
    if (modal) {
        modal.classList.remove('active');
    }
}

// Закрытие при клике на темный фон
const regulusModal = document.getElementById('regulus-modal');
if (regulusModal) {
    regulusModal.addEventListener('click', function(e) {
        if (e.target === this) {
            closeRegulusInfo();
        }
    });
}
// --- ФУНКЦИИ ДЛЯ КАРТОЧЕК КОГТЕВРАНА ---
function showLunaInfo() {
    const modal = document.getElementById('luna-modal');
    if (modal) modal.classList.add('active');
}
function closeLunaInfo() {
    const modal = document.getElementById('luna-modal');
    if (modal) modal.classList.remove('active');
}

function showFlitwickInfo() {
    const modal = document.getElementById('flitwick-modal');
    if (modal) modal.classList.add('active');
}
function closeFlitwickInfo() {
    const modal = document.getElementById('flitwick-modal');
    if (modal) modal.classList.remove('active');
}

function showChoInfo() {
    const modal = document.getElementById('cho-modal');
    if (modal) modal.classList.add('active');
}
function closeChoInfo() {
    const modal = document.getElementById('cho-modal');
    if (modal) modal.classList.remove('active');
}

// Закрытие при клике на темный фон для всех трёх
['luna', 'flitwick', 'cho'].forEach(name => {
    const modal = document.getElementById(`${name}-modal`);
    if (modal) {
        modal.addEventListener('click', function(e) {
            if (e.target === this) {
                modal.classList.remove('active');
            }
        });
    }
});
// --- ЛОГИКА КАРТЫ ЗАМКА ---

function openCastleMap() {
    const mapScreen = document.getElementById('castle-map-screen');
    if (mapScreen) {
        mapScreen.classList.add('active');
    }
}

function closeCastleMap() {
    const mapScreen = document.getElementById('castle-map-screen');
    if (mapScreen) {
        mapScreen.classList.remove('active');
    }
}

// Закрытие карты при клике на темный фон
const mapScreen = document.getElementById('castle-map-screen');
if (mapScreen) {
    mapScreen.addEventListener('click', function(e) {
        if (e.target === this) {
            closeCastleMap();
        }
    });
}
// --- ЛОГИКА КАРТЫ ХОГСМИДА ---

function openHogsmeadeMap() {
    const screen = document.getElementById('hogsmeade-screen');
    if (screen) {
        screen.classList.add('active');
    }
}

function closeHogsmeadeMap() {
    const screen = document.getElementById('hogsmeade-screen');
    if (screen) {
        screen.classList.remove('active');
    }
}

// Закрытие при клике на темный фон (но у нас белый фон, так что клик по пустому месту)
const hogsmeadeScreen = document.getElementById('hogsmeade-screen');
if (hogsmeadeScreen) {
    hogsmeadeScreen.addEventListener('click', function(e) {
        if (e.target === this) {
            closeHogsmeadeMap();
        }
    });
}
// --- ГЕНЕРАТОР СНЕГА ---
function createSnow() {
    const container = document.getElementById('snow-container');
    if (!container) return;

    // Очищаем старый снег, чтобы не было дублей
    container.innerHTML = '';

    const snowflakeCount = 70; // Количество снежинок (можете увеличить для густоты)

    for (let i = 0; i < snowflakeCount; i++) {
        const snowflake = document.createElement('div');
        snowflake.classList.add('snowflake');

        // Случайный размер снежинки (от 2 до 6 пикселей)
        const size = Math.random() * 4 + 2;
        snowflake.style.width = size + 'px';
        snowflake.style.height = size + 'px';

        // Случайная позиция по горизонтали
        snowflake.style.left = Math.random() * 100 + 'vw';

        // Случайная скорость падения (от 4 до 10 секунд)
        snowflake.style.animationDuration = (Math.random() * 6 + 4) + 's';

        // Случайная задержка, чтобы снег падал не синхронно
        snowflake.style.animationDelay = Math.random() * 5 + 's';

        // Случайная прозрачность
        snowflake.style.opacity = Math.random() * 0.5 + 0.3;

        container.appendChild(snowflake);
    }
}

// Обновляем функцию открытия карты, чтобы она запускала снег
const originalOpenHogsmeadeMap = openHogsmeadeMap;
openHogsmeadeMap = function() {
    originalOpenHogsmeadeMap(); // Открываем карту
    createSnow();               // И запускаем снег
};
// --- ФУНКЦИИ ДЛЯ КАРТОЧЕК ПУФФЕНДУЯ ---

// Седрик
function showCedricInfo() {
    const modal = document.getElementById('cedric-modal');
    if (modal) modal.classList.add('active');
    createSparks(window.innerWidth / 2, window.innerHeight / 2); // Фейерверк
}
function closeCedricInfo() {
    const modal = document.getElementById('cedric-modal');
    if (modal) modal.classList.remove('active');
}

// Стебль
function showSproutInfo() {
    const modal = document.getElementById('sprout-modal');
    if (modal) modal.classList.add('active');
    createSparks(window.innerWidth / 2, window.innerHeight / 2); // Фейерверк
}
function closeSproutInfo() {
    const modal = document.getElementById('sprout-modal');
    if (modal) modal.classList.remove('active');
}

// Ньют
function showNewtInfo() {
    const modal = document.getElementById('newt-modal');
    if (modal) modal.classList.add('active');
    createSparks(window.innerWidth / 2, window.innerHeight / 2); // Фейерверк
}
function closeNewtInfo() {
    const modal = document.getElementById('newt-modal');
    if (modal) modal.classList.remove('active');
}

// Закрытие при клике на темный фон для всех трёх
['cedric', 'sprout', 'newt'].forEach(name => {
    const modal = document.getElementById(`${name}-modal`);
    if (modal) {
        modal.addEventListener('click', function(e) {
            if (e.target === this) {
                modal.classList.remove('active');
            }
        });
    }
});
// --- ЛОГИКА АНИМАЦИИ СЛЕДОВ И ВОЛКА ---
let animationTimeout;
let isMapOpen = false; 

function startMapAnimation() {
    if (!isMapOpen) return;

    const wolf = document.getElementById('wolf-gif');
    if (!wolf) return;

    // Сразу показываем волка и запускаем анимацию
    wolf.classList.add('wolf-running');
    wolf.style.display = 'block';

    // Через 8 секунд всё начинается заново
    animationTimeout = setTimeout(() => {
        if (!isMapOpen) return;
        
        wolf.classList.remove('wolf-running');
        wolf.style.display = 'none';
        
        // Небольшая пауза перед следующим появлением
        setTimeout(() => {
            startMapAnimation(); 
        }, 2000); // 2 секунды паузы
    }, 8000); 
}
// Переопределяем функцию открытия карты
const originalOpenCastleMap = openCastleMap;
openCastleMap = function() {
    console.log("Карта открыта, запускаем анимацию");
    originalOpenCastleMap();
    isMapOpen = true;
    startMapAnimation(); 
};

// Переопределяем функцию закрытия карты, чтобы останавливать анимацию
const originalCloseCastleMap = closeCastleMap;
closeCastleMap = function() {
    originalCloseCastleMap();
    isMapOpen = false;
    clearTimeout(animationTimeout); 
    
    // Убираем поиск tracks (следов), так как их больше нет в HTML
    const wolf = document.getElementById('wolf-gif');
    if (wolf) {
        wolf.classList.remove('wolf-running');
        wolf.style.display = 'none';
    }
};
// --- ГЕНЕРАТОР СНЕГА ДЛЯ КАРТЫ ЗАМКА ---
function createCastleSnow() {
    const container = document.getElementById('snow-container-castle');
    if (!container) return;

    container.innerHTML = ''; // Очищаем старый снег

    const snowflakeCount = 70; // Количество снежинок

    for (let i = 0; i < snowflakeCount; i++) {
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

// Переопределяем функцию открытия карты замка, чтобы запускать снег
const originalOpenCastleMapForSnow = openCastleMap;
openCastleMap = function() {
    originalOpenCastleMapForSnow();
    createCastleSnow(); // Запускаем снег
};
// --- ЛОГИКА ИГРЫ "ЗЕЛЬЕВАРЕНИЕ" ---
let isStoveOn = false;
let isSteamReady = false;
let selectedIngredient = null;
let currentStep = 0;
let steamInterval = null;

// Перемешивание
let isStirring = false;
let currentAngle = 0;
let totalRotation = 0;
let cauldronCenter = { x: 0, y: 0 };

const recipeSteps = [
    { action: "add", ingredient: "Яйцо огневицы", text: "Добавьте яйцо огневицы" },
    { action: "add", ingredient: "Хрен", text: "Добавьте хрен" },
    { action: "heat", text: "Нагрейте котел" },
    { action: "add", ingredient: "Сок луковицы морского лука", text: "Влейте сок луковицы" },
    { action: "stir", text: "Энергично перемешайте (3 оборота)" },
    { action: "add", ingredient: "Нарост растопырника", text: "Добавьте нарост растопырника" },
    { action: "heat", text: "Снова нагрейте котел" },
    { action: "add", ingredient: "Настойка тимьяна", text: "Влейте настойку тимьяна" },
    { action: "stir", text: "Медленно перемешайте (3 оборота)" },
    { action: "add", ingredient: "Скорлупа окками", text: "Всыпьте скорлупу окками" },
    { action: "stir", text: "Перемешайте (3 оборота)" },
    { action: "heat", text: "Снова нагрейте котел" },
    { action: "add", ingredient: "Рута обыкновенная", text: "Добавьте руту" },
    { action: "stir", text: "Энергично перемешайте (3 оборота)" },
    { action: "heat", text: "В последний раз нагрейте котел" },
    { action: "win", text: "Готово!" }
];

const allIngredients = [
    { name: "Яйцо огневицы", img: "images/fire-egg.png" },
    { name: "Хрен", img: "images/horseradish.png" },
    { name: "Сок луковицы морского лука", img: "images/squill.png" },
    { name: "Нарост растопырника", img: "images/snargaluff.png" },
    { name: "Настойка тимьяна", img: "images/thyme.png" },
    { name: "Скорлупа окками", img: "images/occamy.png" },
    { name: "Рута обыкновенная", img: "images/rue.png" }
];

function startPotionGame() {
    document.getElementById('potion-game').classList.add('active');
    resetPotionGame();
}

function resetPotionGame() {
    currentStep = 0;
    isStoveOn = false;
    isSteamReady = false;
    selectedIngredient = null;
    
    document.getElementById('fire-gif').style.display = 'none';
    document.getElementById('warning-text').style.display = 'none';
    document.getElementById('potion-victory').style.display = 'none';
    document.getElementById('potion-fail').style.display = 'none';
    document.getElementById('spoon').style.display = 'none';
    stopSteam();

    // Генерируем ингредиенты
    const grid = document.getElementById('ingredients-grid');
    grid.innerHTML = '';
    allIngredients.forEach(ing => {
        const div = document.createElement('div');
        div.classList.add('ingredient-item');
        div.innerHTML = `<img src="${ing.img}" title="${ing.name}">`;
        div.onclick = () => selectIngredient(ing.name, div);
        grid.appendChild(div);
    });

    updateBookUI();
    
    // Запоминаем центр котла для перемешивания
    setTimeout(() => {
        const cauldron = document.getElementById('cauldron');
        const rect = cauldron.getBoundingClientRect();
        cauldronCenter = { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
    }, 100);
}

function selectIngredient(name, element) {
    document.querySelectorAll('.ingredient-item').forEach(el => el.classList.remove('selected'));
    selectedIngredient = name;
    element.classList.add('selected');
}

function toggleStove() {
    isStoveOn = !isStoveOn;
    document.getElementById('fire-gif').style.display = isStoveOn ? 'block' : 'none';
    if (isStoveOn) {
        setTimeout(() => {
            if(isStoveOn) {
                isSteamReady = true;
                startSteam();
            }
        }, 5000);
    } else {
        isSteamReady = false;
        stopSteam();
    }
}

// Клик по котлу
document.getElementById('cauldron').addEventListener('click', function() {
    if (currentStep >= recipeSteps.length) return;
    const step = recipeSteps[currentStep];

    if (step.action === "heat") {
        if (!isStoveOn || !isSteamReady) {
            showWarning("Сначала нагрейте котел!");
        } else {
            currentStep++;
            updateBookUI();
        }
        return;
    }

    if (step.action === "stir") {
        showWarning("Сначала перемешайте зелье!");
        return;
    }

    if (step.action === "add") {
        if (!selectedIngredient) {
            showWarning("Выберите ингредиент!");
            return;
        }
        if (!isStoveOn || !isSteamReady) {
            showWarning("Котел холодный, Поттер!");
            return;
        }
        if (selectedIngredient !== step.ingredient) {
            showWarning("Не тот ингредиент!");
            return;
        }

        // Успешное добавление
        selectedIngredient = null;
        document.querySelectorAll('.ingredient-item').forEach(el => el.classList.remove('selected'));
        currentStep++;
        updateBookUI();
    }
});

// Логика перемешивания (зажать мышь и водить)
const cauldronArea = document.querySelector('.cauldron-area');

cauldronArea.addEventListener('mousedown', (e) => {
    if (currentStep < recipeSteps.length && recipeSteps[currentStep].action === "stir") {
        isStirring = true;
        totalRotation = 0;
        document.getElementById('spoon').style.display = 'block';
        updateSpoonRotation(e);
    }
});

window.addEventListener('mousemove', (e) => {
    if (isStirring) updateSpoonRotation(e);
});

window.addEventListener('mouseup', () => {
    if (isStirring) {
        isStirring = false;
        document.getElementById('spoon').style.display = 'none';
    }
});

function updateSpoonRotation(e) {
    // Вычисляем угол между центром котла и мышкой
    const angle = Math.atan2(e.clientY - cauldronCenter.y, e.clientX - cauldronCenter.x) * (180 / Math.PI);
    
    if (currentAngle !== 0) {
        let diff = angle - currentAngle;
        // Обработка перехода через 180 градусов
        if (diff > 180) diff -= 360;
        if (diff < -180) diff += 360;
        totalRotation += Math.abs(diff);
    }
    currentAngle = angle;

    // Крутим ложку
    document.getElementById('spoon').style.transform = `translateX(-50%) rotate(${angle + 90}deg)`;

    // 3 полных оборота (1080 градусов)
    if (totalRotation > 1080) {
        isStirring = false;
        document.getElementById('spoon').style.display = 'none';
        currentAngle = 0;
        currentStep++;
        updateBookUI();
    }
}

// Обновление книги
function updateBookUI() {
    const list = document.getElementById('steps-list');
    list.innerHTML = '';
    
    recipeSteps.forEach((step, index) => {
        const li = document.createElement('li');
        li.innerText = step.text;
        if (index === currentStep) li.classList.add('active-step');
        list.appendChild(li);
    });

    if (currentStep >= recipeSteps.length) {
        document.getElementById('potion-victory').style.display = 'block';
    }
}

function showWarning(text) {
    const warn = document.getElementById('warning-text');
    warn.innerText = text;
    warn.style.display = 'block';
    setTimeout(() => { warn.style.display = 'none'; }, 2000);
}

function startSteam() {
    if (steamInterval) return;
    steamInterval = setInterval(() => {
        const container = document.getElementById('steam-container');
        const particle = document.createElement('div');
        particle.classList.add('steam-particle');
        const size = Math.random() * 20 + 10;
        particle.style.width = size + 'px';
        particle.style.height = size + 'px';
        particle.style.left = (Math.random() * 150 + 50) + 'px';
        particle.style.animationDuration = (Math.random() * 1.5 + 1.5) + 's';
        container.appendChild(particle);
        setTimeout(() => particle.remove(), 3000);
    }, 100);
}

function stopSteam() { 
    clearInterval(steamInterval); 
    steamInterval = null; 
}

function exitPotionGame() {
    document.getElementById('potion-game').classList.remove('active');
    stopSteam();
}
