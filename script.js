// Функция открытия галереи факультета
function openGallery(house) {
    // Скрываем меню с кнопками
    document.getElementById('houses-menu').style.display = 'none';
    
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
document.getElementById('character-modal').addEventListener('click', function(e) {
    if (e.target === this) {
        closeHarryInfo();
    }
});
// --- МАГИЧЕСКИЙ ФЕЙЕРВЕРК ---
function createSparks(x, y) {
    const colors = ['#ffdf00', '#ff0000', '#00ff00', '#0000ff', '#ff00ff']; // Золото, красный, зеленый, синий, фиолетовый
    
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
        
        // Добавляем искру на страницу
        document.body.appendChild(spark);
        
        // Удаляем искру через 0.8 секунды (когда анимация закончится)
        setTimeout(() => {
            spark.remove();
        }, 800);
    }
}

// Отслеживаем клики по всей странице
document.addEventListener('click', function(e) {
    // Проверяем, кликнули ли мы по картинке Гарри или по кнопке закрытия
    // (Чтобы фейерверк не срабатывал при клике на пустом месте)
    if (e.target.id === 'char-image' || e.target.innerText === 'Закрыть карту' || e.target.alt === 'Гарри Поттер') {
        createSparks(e.clientX, e.clientY);
    }
});
// --- ГЕНЕРАТОР МАГИЧЕСКИХ ОГОНЬКОВ ---
function createMagicDust() {
    const dustContainer = document.getElementById('magic-dust');
    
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
        
        // Случайная задержка старта, чтобы они не летели все сразу одной кучей
        particle.style.animationDelay = Math.random() * 10 + 's';
        
        // Случайная скорость полета (от 8 до 20 секунд на один пролет)
        particle.style.animationDuration = (Math.random() * 12 + 8) + 's';
        
        // Добавляем огонек на страницу
        dustContainer.appendChild(particle);
    }
}

// Запускаем генератор, как только страница загрузится
window.addEventListener('DOMContentLoaded', createMagicDust);
// --- УПРАВЛЕНИЕ МУЗЫКОЙ ---
function toggleMusic() {
    const audio = document.getElementById('bg-music');
    const btn = document.getElementById('music-btn');
    
    if (audio.paused) {
        audio.play();
        btn.innerHTML = "🔇 Выключить музыку";
        // Делаем кнопку чуть более яркой, когда играет
        btn.style.color = "#fff"; 
        btn.style.borderColor = "#fff";
    } else {
        audio.pause();
        btn.innerHTML = "🎵 Включить музыку";
        // Возвращаем золотой цвет
        btn.style.color = "#d4af37"; 
        btn.style.borderColor = "#d4af37";
    }
}
// --- ЛОГИКА МИНИ-ИГРЫ "ПОЙМАЙ СНИТЧ" ---
let snitchClicks = 0;
let snitchTimer = null;
let isGameRunning = false;

// Запуск игры
function startQuidditchGame() {
    document.getElementById('quidditch-game').classList.add('active');
    document.getElementById('snitch-score').innerText = '0';
    document.getElementById('victory-screen').classList.remove('active');
    document.getElementById('snitch').style.display = 'block';
    
    snitchClicks = 0;
    isGameRunning = true;
    
    // Запускаем движение снитча каждые 800 миллисекунд
    moveSnitch();
    snitchTimer = setInterval(moveSnitch, 800); 
}

// Движение снитча (появление в случайном месте)
function moveSnitch() {
    if (!isGameRunning) return;
    
    const snitch = document.getElementById('snitch');
    
    // Вычисляем случайные координаты (не выходя за пределы экрана)
    // Отнимаем размеры снитча и отступы, чтобы он не улетал за край
    const maxX = window.innerWidth - 150; 
    const maxY = window.innerHeight - 150;
    
    const randomX = Math.random() * maxX;
    const randomY = Math.random() * maxY;
    
    snitch.style.left = randomX + 'px';
    snitch.style.top = randomY + 'px';
    
    // Немного случайного поворота для реалистичности
    const randomRotate = (Math.random() - 0.5) * 45;
    snitch.style.transform = `rotate(${randomRotate}deg)`;
}

// Клик по снитчу
function catchSnitch() {
    if (!isGameRunning) return;
    
    snitchClicks++;
    document.getElementById('snitch-score').innerText = snitchClicks;
    
    // Сразу перемещаем снитч после клика, чтобы было сложнее
    moveSnitch();
    
    // Проверка победы
    if (snitchClicks >= 10) {
        winGame();
    }
}

// Победа
function winGame() {
    isGameRunning = false;
    clearInterval(snitchTimer); // Останавливаем таймер
    document.getElementById('snitch').style.display = 'none'; // Прячем снитч
    document.getElementById('victory-screen').classList.add('active'); // Показываем экран победы
}

// Выход из игры
function exitQuidditchGame() {
    isGameRunning = false;
    clearInterval(snitchTimer);
    document.getElementById('quidditch-game').classList.remove('active');
    document.getElementById('victory-screen').classList.remove('active');
    document.getElementById('snitch').style.display = 'block'; // Возвращаем снитч для след. игры
}
