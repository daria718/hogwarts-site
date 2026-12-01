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
