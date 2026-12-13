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
    if (audioCtx.state === 'suspended') { try { await audioCtx.resume(); } catch (err) { } }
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

function stopSynthMusic() { clearTimeout(melodyTimer); melodyTimer = null; }

function updateMusicButton(playing) {
    const btn = document.getElementById('music-btn');
    if (!btn) return;
    if (playing) { btn.innerHTML = "🔇 Выключить музыку"; btn.style.color = "#fff"; btn.style.borderColor = "#fff"; } 
    else { btn.innerHTML = "🎵 Включить музыку"; btn.style.color = "#d4af37"; btn.style.borderColor = "#d4af37"; }
}

async function toggleMusic(e) {
    if (e) { e.preventDefault(); e.stopPropagation(); }
    if (!isMusicPlaying) { isMusicPlaying = true; updateMusicButton(true); await startSynthMusic(); } 
    else { isMusicPlaying = false; updateMusicButton(false); stopSynthMusic(); }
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

// НОВЫЕ ПЕРЕМЕННЫЕ ДЛЯ 3D СНИТЧА
let snitchRenderer, snitchScene, snitchCamera, snitchBody, leftWingPivot, rightWingPivot;
let snitchAnimationId = null;
let isSnitch3DActive = false;
const snitchClock = new THREE.Clock();

async function playQuidditchStartSound() { const ctx = await ensureAudioContext(); if (!ctx) return; playTone(392.00, 0.16, 'triangle', 0.25, 0); playTone(523.25, 0.16, 'triangle', 0.25, 0.09); playTone(659.25, 0.26, 'triangle', 0.28, 0.18); }
async function playSnitchCatchSound(comboCount) { const ctx = await ensureAudioContext(); if (!ctx) return; const baseFreq = 587.33 * Math.pow(1.06, Math.max(0, comboCount - 1)); playTone(baseFreq, 0.14, 'sine', 0.32, 0); playTone(baseFreq * 1.5, 0.18, 'triangle', 0.24, 0.05); }
async function playQuidditchWinSound() { const ctx = await ensureAudioContext(); if (!ctx) return; playTone(523.25, 0.18, 'triangle', 0.28, 0); playTone(659.25, 0.18, 'triangle', 0.28, 0.14); playTone(783.99, 0.22, 'triangle', 0.3, 0.28); playTone(1046.50, 0.55, 'triangle', 0.34, 0.45); }

function init3DSnitch() {
    const container = document.getElementById('snitch');
    if (!container) return;
    container.innerHTML = ''; // Очищаем старый холст

    snitchScene = new THREE.Scene();
    snitchCamera = new THREE.PerspectiveCamera(75, 1, 0.1, 1000); 
    snitchCamera.position.z = 7; 

    snitchRenderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    snitchRenderer.setSize(400, 400); // БЫЛО 200, 200
    container.appendChild(snitchRenderer.domElement);

    snitchScene.add(new THREE.AmbientLight(0xffffff, 0.6));
    const pLight = new THREE.PointLight(0xffd700, 2, 15);
    pLight.position.set(3, 4, 5);
    snitchScene.add(pLight);

    const snitchGroup = new THREE.Group();

    // Шарик
    const goldMaterial = new THREE.MeshStandardMaterial({ 
        color: 0xffd700,       // Тот же золотой цвет, что и у крыльев
        metalness: 0.9, 
        roughness: 0.1,
        emissive: 0xffaa00,    // Добавили свечение, как у крыльев
        emissiveIntensity: 0.5 // Яркость свечения
    });

    snitchBody = new THREE.Mesh(new THREE.SphereGeometry(0.8, 32, 32), goldMaterial);
    snitchGroup.add(snitchBody);

    // Крылья
    const textureLoader = new THREE.TextureLoader();
    const wingTexture = textureLoader.load('images/wings.png'); 
    const wingMaterial = new THREE.MeshStandardMaterial({
        map: wingTexture, color: 0xffd700, transparent: true, alphaTest: 0.1,
        side: THREE.DoubleSide, metalness: 0.8, roughness: 0.2, emissive: 0xffaa00, emissiveIntensity: 0.5
    });

    leftWingPivot = new THREE.Group();
    leftWingPivot.position.set(-0.6, 0, 0);
    const leftWingGeo = new THREE.PlaneGeometry(3.8, 1.8);
    const leftUvs = leftWingGeo.attributes.uv;
    for (let i = 0; i < leftUvs.count; i++) leftUvs.setX(i, leftUvs.getX(i) * 0.5);
    const leftWing = new THREE.Mesh(leftWingGeo, wingMaterial);
    leftWing.position.x = -1.9;
    leftWingPivot.add(leftWing);
    snitchGroup.add(leftWingPivot);

    rightWingPivot = new THREE.Group();
    rightWingPivot.position.set(0.6, 0, 0);
    const rightWingGeo = new THREE.PlaneGeometry(3.8, 1.8);
    const rightUvs = rightWingGeo.attributes.uv;
    for (let i = 0; i < rightUvs.count; i++) rightUvs.setX(i, rightUvs.getX(i) * 0.5 + 0.5);
    const rightWing = new THREE.Mesh(rightWingGeo, wingMaterial);
    rightWing.position.x = 1.9;
    rightWingPivot.add(rightWing);
    snitchGroup.add(rightWingPivot);

    snitchScene.add(snitchGroup);
}

function animate3DSnitch() {
    if (!isSnitch3DActive) return;
    snitchAnimationId = requestAnimationFrame(animate3DSnitch);

    const time = snitchClock.getElapsedTime();
    snitchBody.rotation.y += 0.03;
    snitchBody.rotation.x += 0.02;
    leftWingPivot.rotation.y = Math.sin(time * 25) * 0.8;
    rightWingPivot.rotation.y = -Math.sin(time * 25) * 0.8;

    snitchRenderer.render(snitchScene, snitchCamera);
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
    // ДОБАВИТЬ ВОТ ЭТИ СТРОЧКИ:
    init3DSnitch();
    isSnitch3DActive = true;
    snitchClock.start();
    animate3DSnitch();
    await playQuidditchStartSound();
    moveSnitch();
    clearInterval(snitchTimer);
    snitchTimer = setInterval(moveSnitch, 800);
}

function moveSnitch() {
    if (!isGameRunning) return;
    const snitch = document.getElementById('snitch'); if (!snitch) return;
    
    // БЫЛО 200, СТАЛО 400
    const maxX = Math.max(0, window.innerWidth - 400); 
    const maxY = Math.max(0, window.innerHeight - 400);
    
    snitch.style.left = (Math.random() * maxX) + 'px';
    snitch.style.top = (Math.random() * maxY) + 'px';
    snitch.style.transform = `rotate(${(Math.random() - 0.5) * 45}deg)`;
}

async function catchSnitch() {
    if (!isGameRunning) return;
    snitchClicks++;
    const scoreEl = document.getElementById('snitch-score');
    if (scoreEl) scoreEl.innerText = snitchClicks;
    if (snitchClicks >= 10) { await playQuidditchWinSound(); winGame(); } 
    else { await playSnitchCatchSound(snitchClicks); moveSnitch(); }
}

function winGame() {
    isGameRunning = false; isSnitch3DActive = false; if (snitchAnimationId) cancelAnimationFrame(snitchAnimationId); clearInterval(snitchTimer); snitchTimer = null;
    const snitchEl = document.getElementById('snitch'); const victoryScreen = document.getElementById('victory-screen');
    if (snitchEl) snitchEl.style.display = 'none';
    if (victoryScreen) victoryScreen.classList.add('active');
}

function exitQuidditchGame() {
    isGameRunning = false; isSnitch3DActive = false; if (snitchAnimationId) cancelAnimationFrame(snitchAnimationId); clearInterval(snitchTimer); snitchTimer = null;
    const gameScreen = document.getElementById('quidditch-game'); const victoryScreen = document.getElementById('victory-screen'); const snitchEl = document.getElementById('snitch');
    if (gameScreen) gameScreen.classList.remove('active');
    if (victoryScreen) victoryScreen.classList.remove('active');
    if (snitchEl) snitchEl.style.display = 'block';
}

// --- МЕНЮ ИГР ---
function openGamesMenu() { const menu = document.getElementById('games-menu-screen'); if (menu) menu.classList.add('active'); createMenuCandles(); }
function closeGamesMenu() { const menu = document.getElementById('games-menu-screen'); if (menu) menu.classList.remove('active'); }

function createMenuCandles() {
    const container = document.getElementById('menu-candles-container');
    if (!container) return;
    container.innerHTML = '';
    for (let i = 0; i < 24; i++) {
        const candle = document.createElement('div'); candle.classList.add('menu-candle');
        let leftPos = (Math.random() > 0.5) ? (Math.random() * 20 + 5) : (Math.random() * 20 + 75);
        candle.style.left = leftPos + '%'; candle.style.top = (Math.random() * 85 + 5) + '%';
        candle.style.transform = `scale(${Math.random() * 0.6 + 0.6})`;
        candle.style.animationDelay = Math.random() * 4 + 's'; candle.style.animationDuration = (Math.random() * 3 + 3) + 's';
        container.appendChild(candle);
    }
}

// --- КАРТА ЗАМКА ---
let animationTimeout;
let isMapOpen = false; 

function openCastleMap() {
    const mapScreen = document.getElementById('castle-map-screen');
    if (mapScreen) mapScreen.classList.add('active');
    createCastleSnow(); isMapOpen = true; startMapAnimation(); 
}

function closeCastleMap() {
    const mapScreen = document.getElementById('castle-map-screen');
    if (mapScreen) mapScreen.classList.remove('active');
    isMapOpen = false; clearTimeout(animationTimeout); 
    const wolf = document.getElementById('wolf-gif');
    if (wolf) { wolf.classList.remove('wolf-running'); wolf.style.display = 'none'; }
}

function startMapAnimation() {
    if (!isMapOpen) return;
    const wolf = document.getElementById('wolf-gif'); if (!wolf) return;
    wolf.classList.add('wolf-running'); wolf.style.display = 'block';
    animationTimeout = setTimeout(() => {
        if (!isMapOpen) return;
        wolf.classList.remove('wolf-running'); wolf.style.display = 'none';
        setTimeout(() => { startMapAnimation(); }, 2000); 
    }, 8000); 
}

function createCastleSnow() {
    const container = document.getElementById('snow-container-castle');
    if (!container) return; container.innerHTML = '';
    for (let i = 0; i < 70; i++) {
        const snowflake = document.createElement('div'); snowflake.classList.add('snowflake');
        const size = Math.random() * 4 + 2;
        snowflake.style.width = size + 'px'; snowflake.style.height = size + 'px';
        snowflake.style.left = Math.random() * 100 + 'vw';
        snowflake.style.animationDuration = (Math.random() * 6 + 4) + 's';
        snowflake.style.animationDelay = Math.random() * 5 + 's'; snowflake.style.opacity = Math.random() * 0.5 + 0.3;
        container.appendChild(snowflake);
    }
}

// --- КАРТА ХОГСМИДА ---
function openHogsmeadeMap() { const screen = document.getElementById('hogsmeade-screen'); if (screen) screen.classList.add('active'); createHogsmeadeSnow(); }
function closeHogsmeadeMap() { const screen = document.getElementById('hogsmeade-screen'); if (screen) screen.classList.remove('active'); }

function createHogsmeadeSnow() {
    const container = document.getElementById('snow-container');
    if (!container) return; container.innerHTML = '';
    for (let i = 0; i < 70; i++) {
        const snowflake = document.createElement('div'); snowflake.classList.add('snowflake');
        const size = Math.random() * 4 + 2;
        snowflake.style.width = size + 'px'; snowflake.style.height = size + 'px';
        snowflake.style.left = Math.random() * 100 + 'vw';
        snowflake.style.animationDuration = (Math.random() * 6 + 4) + 's';
        snowflake.style.animationDelay = Math.random() * 5 + 's'; snowflake.style.opacity = Math.random() * 0.5 + 0.3;
        container.appendChild(snowflake);
    }
}

// --- МАГИЧЕСКИЕ ИСКРЫ ---
function createSparks(x, y) {
    const colors = ['#ffdf00', '#ff0000', '#00ff00', '#0000ff', '#ff00ff'];
    for (let i = 0; i < 30; i++) {
        const spark = document.createElement('div'); spark.classList.add('spark');
        spark.style.left = x + 'px'; spark.style.top = y + 'px';
        const color = colors[Math.floor(Math.random() * colors.length)];
        spark.style.backgroundColor = color; spark.style.boxShadow = `0 0 10px ${color}, 0 0 20px ${color}`;
        const tx = (Math.random() - 0.5) * 300; const ty = (Math.random() - 0.5) * 300;
        spark.style.setProperty('--tx', `${tx}px`); spark.style.setProperty('--ty', `${ty}px`);
        document.body.appendChild(spark);
        setTimeout(() => { spark.remove(); }, 800);
    }
}

// --- ИГРА "ЗЕЛЬЕВАРЕНИЕ" ---
let potionsGameState = { currentStep: 0, isStoveOn: false, isSteamReady: false, selectedIngredient: null, currentBookPage: 0, steamInterval: null, mistakes: 0 };

const potionRecipe = [
    { type: 'add', item: 'Яйцо огневицы', text: 'Добавьте яйцо огневицы' },
    { type: 'add', item: 'Хрен', text: 'Добавьте хрен' },
    { type: 'heat', text: 'Нагрейте котел' },
    { type: 'add', item: 'Сок луковицы морского лука', text: 'Влейте сок луковицы' },
    { type: 'stir', text: 'Энергично перемешайте' },
    { type: 'add', item: 'Нарост растопырника', text: 'Добавьте нарост растопырника' },
    { type: 'heat', text: 'Снова нагрейте котел' },
    { type: 'add', item: 'Настойка тимьяна', text: 'Влейте настойку тимьяна' },
    { type: 'stir', text: 'Медленно перемешайте' },
    { type: 'add', item: 'Скорлупа окками', text: 'Всыпьте скорлупу окками' },
    { type: 'stir', text: 'Энергично перемешайте' },
    { type: 'heat', text: 'Снова нагрейте котел' },
    { type: 'add', item: 'Рута обыкновенная', text: 'Добавьте руту' },
    { type: 'stir', text: 'Энергично перемешайте' },
    { type: 'heat', text: 'Нагрейте в последний раз' }
];

const potionIngredients = [
    { name: "Яйцо огневицы", img: "images/fire-egg.png" },
    { name: "Хрен", img: "images/horseradish.png" },
    { name: "Сок луковицы морского лука", img: "images/squill.png" },
    { name: "Нарост растопырника", img: "images/snargaluff.png" },
    { name: "Настойка тимьяна", img: "images/thyme.png" },
    { name: "Скорлупа окками", img: "images/occamy.png" },
    { name: "Рута обыкновенная", img: "images/rue.png" }
];

function startPotionGame() {
    const game = document.getElementById('potion-game');
    if (!game) return;
    game.classList.add('active');
    
    potionsGameState = { currentStep: 0, isStoveOn: false, isSteamReady: false, selectedIngredient: null, currentBookPage: 0, steamInterval: null, mistakes: 0 };
    
    const fire = document.getElementById('fire-gif'); if(fire) fire.style.display = 'none';
    const warn = document.getElementById('warning-text'); if(warn) warn.style.display = 'none';
    const vict = document.getElementById('potion-victory'); if(vict) vict.style.display = 'none';
    const fail = document.getElementById('potion-fail'); if(fail) fail.style.display = 'none';
    const stir = document.getElementById('stir-buttons'); if(stir) stir.style.display = 'none';
    const stove = document.getElementById('stove'); if(stove) stove.style.pointerEvents = 'auto';
    clearInterval(potionsGameState.steamInterval);
    const steam = document.getElementById('steam-container'); if(steam) steam.innerHTML = '';

    renderPotionBook();
    renderIngredientsCabinet();
    
    // Запускаем огоньки в подземелье
    createPotionDust(); 
}

// НОВАЯ ФУНКЦИЯ ДЛЯ СОЗДАНИЯ ОГОНЬКОВ
function createPotionDust() {
    const dustContainer = document.getElementById('potion-dust');
    if (!dustContainer) return;

    dustContainer.innerHTML = ''; // Очищаем старые
    const colors = ['#87ceeb', '#8a2be2', '#00bfff', '#9400d3', '#4169e1']; // Голубые и фиолетовые оттенки

    for (let i = 0; i < 45; i++) {
        const particle = document.createElement('div');
        particle.classList.add('potion-dust-particle');
        
        const size = Math.random() * 5 + 3;
        particle.style.width = size + 'px';
        particle.style.height = size + 'px';
        particle.style.left = Math.random() * 100 + 'vw';
        particle.style.animationDelay = Math.random() * 10 + 's';
        particle.style.animationDuration = (Math.random() * 12 + 8) + 's';

        // Выбираем случайный цвет
        const color = colors[Math.floor(Math.random() * colors.length)];
        particle.style.backgroundColor = color;
        particle.style.boxShadow = `0 0 8px ${color}, 0 0 15px ${color}`; // Свечение

        dustContainer.appendChild(particle);
    }
}

function renderPotionBook() {
    const list = document.getElementById('ingredients-list-text');
    const steps = document.getElementById('steps-list-text');
    const title = document.getElementById('book-left-title');
    const btn = document.getElementById('page-btn');
    if(!list || !steps || !title || !btn) return;
    
    const itemsPerPage = 6; 
    if (potionsGameState.currentBookPage === 0) {
        title.innerText = "Ингредиенты:"; list.style.display = 'block'; steps.style.display = 'none'; btn.innerText = "Шаги ➔";
        list.innerHTML = potionIngredients.map(ing => `<li>${ing.name}</li>`).join('');
    } else {
        title.innerText = "Приготовление:"; list.style.display = 'none'; steps.style.display = 'block';
        const startIndex = (potionsGameState.currentBookPage - 1) * itemsPerPage;
        const endIndex = startIndex + itemsPerPage;
        const pageSteps = potionRecipe.slice(startIndex, endIndex);

        steps.innerHTML = pageSteps.map((step, index) => {
            const globalIndex = startIndex + index;
            const isActive = globalIndex === potionsGameState.currentStep ? 'style="color: #b30000; font-weight: bold;"' : '';
            return `<li ${isActive}>${step.text}</li>`;
        }).join('');

        btn.innerText = (endIndex >= potionRecipe.length) ? "К началу ⬅" : "Далее ➔";
    }
}

function flipBookPage() {
    if (potionsGameState.currentBookPage === 0) potionsGameState.currentBookPage = 1; 
    else {
        const totalStepPages = Math.ceil(potionRecipe.length / 6); 
        if (potionsGameState.currentBookPage < totalStepPages) potionsGameState.currentBookPage++; 
        else potionsGameState.currentBookPage = 0; 
    }
    renderPotionBook();
}

function renderIngredientsCabinet() {
    const grid = document.getElementById('ingredients-grid');
    if(!grid) return;
    grid.innerHTML = '';
    potionIngredients.forEach(ing => {
        const div = document.createElement('div');
        div.classList.add('ingredient-item');
        div.innerHTML = `<img src="${ing.img}" title="${ing.name}">`;
        div.onclick = () => {
            document.querySelectorAll('.ingredient-item').forEach(el => el.classList.remove('selected'));
            potionsGameState.selectedIngredient = ing.name;
            div.classList.add('selected');
        };
        grid.appendChild(div);
    });
}

function toggleStove() {
    if (potionsGameState.currentStep >= potionRecipe.length) return;
    
    if (potionsGameState.currentStep === 2) { // Только на 3-м шаге
        potionsGameState.isStoveOn = !potionsGameState.isStoveOn;
        const fire = document.getElementById('fire-gif');
        const stove = document.getElementById('stove');
        
        if(fire) fire.style.display = potionsGameState.isStoveOn ? 'block' : 'none';
        if(stove) stove.classList.remove('glow-gold');
        
        if (potionsGameState.isStoveOn) {
            setTimeout(() => {
                if (potionsGameState.isStoveOn) { 
                    potionsGameState.isSteamReady = true; 
                    startSteamParticles(); 
                    updatePotionProgress(); // Запускаем свечение котла после пара
                }
            }, 5000); 
        } else { 
            potionsGameState.isSteamReady = false; 
            stopSteamParticles(); 
            updatePotionProgress(); 
        }
    }
}

function startSteamParticles() {
    if (potionsGameState.steamInterval) return;
    potionsGameState.steamInterval = setInterval(() => {
        const container = document.getElementById('steam-container'); if(!container) return;
        const particle = document.createElement('div'); particle.classList.add('steam-particle');
        const size = Math.random() * 30 + 10;
        particle.style.width = size + 'px'; particle.style.height = size + 'px';
        particle.style.left = (Math.random() * 200 + 50) + 'px';
        particle.style.animationDuration = (Math.random() * 1.5 + 2) + 's';
        container.appendChild(particle);
        setTimeout(() => particle.remove(), 3500);
    }, 150);
}

function stopSteamParticles() { clearInterval(potionsGameState.steamInterval); potionsGameState.steamInterval = null; }

function stirPotion() {
    const step = potionRecipe[potionsGameState.currentStep];
    if (step && step.type === 'stir') { potionsGameState.currentStep++; updatePotionProgress(); }
}

function castIncendio() {
    const step = potionRecipe[potionsGameState.currentStep];
    if (step && step.type === 'heat') {
        const container = document.getElementById('incendio-sparks');
        const btn = document.getElementById('incendio-btn'); // Берем координаты КНОПКИ
        
        if(container && btn) {
            container.innerHTML = ''; // Очищаем старые искры
            
            // Вычисляем центр кнопки Инсендио
            const btnRect = btn.getBoundingClientRect();
            const containerRect = container.getBoundingClientRect();
            const centerX = (btnRect.left - containerRect.left) + btnRect.width / 2;
            const centerY = (btnRect.top - containerRect.top) + btnRect.height / 2;

            for(let i=0; i<50; i++){
                const spark = document.createElement('div');
                spark.className = 'incendio-spark';
                
                const size = Math.random() * 8 + 4;
                spark.style.width = size + 'px';
                spark.style.height = size + 'px';
                spark.style.background = ['#ff0000', '#ff8c00', '#ffdf00'][Math.floor(Math.random()*3)];
                spark.style.boxShadow = '0 0 10px #ff4500, 0 0 20px #ff0000';
                
                // Ставим искру прямо на кнопку
                spark.style.left = centerX + 'px';
                spark.style.top = centerY + 'px';

                // Разлетаемся в случайные стороны (веером вверх)
                const angle = Math.random() * Math.PI * 2;
                const distance = Math.random() * 150 + 50;
                const tx = Math.cos(angle) * distance;
                const ty = Math.sin(angle) * distance - 50; // Чуть вверх

                spark.style.setProperty('--tx', `${tx}px`);
                spark.style.setProperty('--ty', `${ty}px`);

                container.appendChild(spark);
            }
        }
        
        potionsGameState.currentStep++;
        document.getElementById('incendio-btn').style.display = 'none';
        updatePotionProgress();
    }
}
        potionsGameState.currentStep++;
        document.getElementById('incendio-btn').style.display = 'none';
        updatePotionProgress();
    }
}

function updatePotionProgress() {
    const stove = document.getElementById('stove');
    const cauldron = document.getElementById('cauldron');
    const incendioBtn = document.getElementById('incendio-btn');
    const stirButtons = document.getElementById('stir-buttons');
    
    if(stove) stove.classList.remove('glow-gold');
    if(cauldron) cauldron.classList.remove('glow-gold');
    if(incendioBtn) incendioBtn.style.display = 'none';
    if(stirButtons) stirButtons.style.display = 'none';

    if (potionsGameState.currentStep >= potionRecipe.length) {
        if(cauldron) cauldron.classList.add('glow-gold'); // Подсветка в конце
        return;
    }

    const nextStep = potionRecipe[potionsGameState.currentStep];
    
    if (nextStep.type === 'heat') {
        if (potionsGameState.currentStep === 2) {
            if (!potionsGameState.isSteamReady) { if(stove) stove.classList.add('glow-gold'); } 
            else { if(cauldron) cauldron.classList.add('glow-gold'); }
        } else {
            if(incendioBtn) incendioBtn.style.display = 'block';
        }
    } 
    else if (nextStep.type === 'add') {
        if(cauldron) cauldron.classList.add('glow-gold'); // Подсветка при добавлении
    }
    else if (nextStep.type === 'stir') {
        if(stirButtons) stirButtons.style.display = 'flex';
        const slowBtn = document.getElementById('btn-stir-slow'); const fastBtn = document.getElementById('btn-stir-fast');
        if (nextStep.text.includes('Медленно')) { if(slowBtn) slowBtn.style.display = 'block'; if(fastBtn) fastBtn.style.display = 'none'; } 
        else { if(slowBtn) slowBtn.style.display = 'none'; if(fastBtn) fastBtn.style.display = 'block'; }
    }
    renderPotionBook(); 
}

function showPotionWarning(text) {
    const warn = document.getElementById('warning-text'); if(!warn) return;
    warn.innerText = text; warn.style.display = 'block';
    setTimeout(() => { warn.style.display = 'none'; }, 2500);
}

function exitPotionGame() {
    const game = document.getElementById('potion-game'); 
    if(game) game.classList.remove('active');
    
    // Останавливаем пар и пузырьки, чтобы они не работали в фоне
    stopSteamParticles(); 
}

// --- БЕЗОПАСНАЯ ИНИЦИАЛИЗАЦИЯ ВСЕГО СКРИПТА ---
window.addEventListener('DOMContentLoaded', () => {
    createMagicDust();
    bindMusicButton();

    document.querySelectorAll('.gallery-overlay').forEach(overlay => {
        overlay.addEventListener('click', function(e) { if (e.target === this) closeGallery(); });
    });

    document.querySelectorAll('.character-modal').forEach(modal => {
        modal.addEventListener('click', function(e) { if (e.target === this) this.classList.remove('active'); });
    });

    const cauldronElement = document.getElementById('cauldron');
    if (cauldronElement) {
        cauldronElement.addEventListener('click', function() {
            // Проверка на завершение игры
            if (potionsGameState.currentStep >= potionRecipe.length) {
                const vict = document.getElementById('potion-victory'); 
                if(vict) vict.style.display = 'block';
                return;
            }
            const step = potionRecipe[potionsGameState.currentStep];

            // Логика нагрева
            if (step.type === 'heat') {
                if (potionsGameState.currentStep === 2) {
                    if (!potionsGameState.isStoveOn || !potionsGameState.isSteamReady) { 
                        showPotionWarning("Сначала включите плиту, Поттер!"); 
                    } else { 
                        potionsGameState.currentStep++; 
                        updatePotionProgress(); 
                    }
                } else { 
                    showPotionWarning("Используйте заклинание Инсендио!"); 
                }
                return;
            }

            // Логика добавления ингредиентов
            if (step.type === 'add') {
                if (!potionsGameState.selectedIngredient) { 
                    showPotionWarning("Выберите ингредиент!"); 
                    return; 
                }
                
                // Проверка на правильный ингредиент
                if (potionsGameState.selectedIngredient !== step.item) {
                    showPotionWarning("Не тот ингредиент!");
                    potionsGameState.mistakes++;
                    if (potionsGameState.mistakes >= 2) { 
                        const fail = document.getElementById('potion-fail'); 
                        if(fail) fail.style.display = 'block'; 
                        stopSteamParticles(); 
                    }
                    return;
                }

                // === НАЧАЛО АНИМАЦИИ ПОЛЕТА ИНГРЕДИЕНТА ===
                const selectedEl = document.querySelector('.ingredient-item.selected img');
                const cauldronEl = document.getElementById('cauldron');

                if (selectedEl && cauldronEl) {
                    const startRect = selectedEl.getBoundingClientRect();
                    const endRect = cauldronEl.getBoundingClientRect();

                    // Создаем летящую копию
                    const clone = selectedEl.cloneNode();
                    clone.classList.add('flying-ingredient');
                    clone.style.left = startRect.left + 'px';
                    clone.style.top = startRect.top + 'px';
                    clone.style.width = startRect.width + 'px';
                    clone.style.height = startRect.height + 'px';
                    document.body.appendChild(clone);

                    // Прячем оригинал на полке
                    selectedEl.parentElement.style.visibility = 'hidden';
                    selectedEl.parentElement.classList.remove('selected');

                    // Анимируем полет к котлу
                    requestAnimationFrame(() => {
                        clone.style.left = (endRect.left + endRect.width / 2 - startRect.width / 4) + 'px';
                        clone.style.top = (endRect.top + endRect.height / 2 - startRect.height / 4) + 'px';
                        clone.style.width = (startRect.width / 2) + 'px'; 
                        clone.style.height = (startRect.height / 2) + 'px';
                        clone.style.opacity = '0'; 
                    });

                    // Удаляем копию после завершения анимации
                    setTimeout(() => clone.remove(), 600);
                }
                // === КОНЕЦ АНИМАЦИИ ПОЛЕТА ===

                potionsGameState.selectedIngredient = null;
                potionsGameState.currentStep++;
                updatePotionProgress();
            }
        }); 
    } 
}); // <--- ЗДЕСЬ СТОЯТ ТРИ ЗАКРЫВАЮЩИЕ СКОБКИ, КАК И ДОЛЖНО БЫТЬ
