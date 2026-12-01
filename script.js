// Функция открытия галереи
function openGallery(house) {
    // Скрываем меню с кнопками
    document.getElementById('houses-menu').style.display = 'none';
    
    // Убираем класс 'active' у всех галерей (на всякий случай)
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

// Бонус: закрытие галереи по клику на пустое место (вне картинок)
document.querySelectorAll('.gallery-overlay').forEach(overlay => {
    overlay.addEventListener('click', function(e) {
        // Если кликнули именно по фону, а не по картинке или кнопке
        if (e.target === this) {
            closeGallery();
        }
    });
});
