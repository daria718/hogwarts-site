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
