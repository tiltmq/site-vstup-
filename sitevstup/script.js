// Встав це у файл script.js

// 1. Отримуємо всі елементи, яким потрібен ефект випливання
// Ми вибираємо всі елементи з класами image-slide-in-right та text-slide-in
const slideInElements = document.querySelectorAll('.image-slide-in-right, .text-slide-in');

// 2. Створюємо функцію, яка спрацює, коли елемент стане видимим
const handleIntersection = (entries, observer) => {
    entries.forEach(entry => {
        // 'entry.isIntersecting' = true, якщо елемент потрапив у поле зору
        if (entry.isIntersecting) {
            // Додаємо клас, який містить кінцеві стилі CSS (opacity: 1, transform: 0)
            entry.target.classList.add('is-visible'); 
            
            // Після того, як анімація спрацювала, ми більше не спостерігаємо за цим елементом
            observer.unobserve(entry.target); 
        }
    });
};

// 3. Налаштовуємо Intersection Observer
// threshold: 0.1 означає, що функція спрацює, коли 10% елемента буде видно
const observer = new IntersectionObserver(handleIntersection, {
    threshold: 0.1 
});

// 4. Запускаємо спостереження для кожного елемента, що має випливати
slideInElements.forEach(element => {
    observer.observe(element);
});