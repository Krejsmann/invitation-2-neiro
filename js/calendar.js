// calendar.js - упрощенная версия
let calendarInitialized = false;

function initCalendar() {
    if (calendarInitialized) return;
    
    const calendarDates = document.getElementById('calendarDates');
    if (!calendarDates) return;
    
    // Сначала скрываем календарь
    const calendarSection = document.querySelector('.calendar-section');
    if (calendarSection) {
        calendarSection.style.opacity = '0';
        calendarSection.style.transform = 'translateY(30px)';
    }
    
    // Очищаем и заполняем календарь
    calendarDates.innerHTML = '';
    const totalDays = 28;
    const startDay = 6;
    
    // Пустые ячейки
    for (let i = 0; i < startDay; i++) {
        const emptyCell = document.createElement('div');
        emptyCell.className = 'date-cell empty';
        calendarDates.appendChild(emptyCell);
    }
    
    // Даты февраля
    for (let day = 1; day <= totalDays; day++) {
        const dateCell = document.createElement('div');
        dateCell.className = 'date-cell';
        dateCell.textContent = day;
        dateCell.dataset.day = day;
        
        // Начальное состояние для анимации
        dateCell.style.opacity = '0';
        dateCell.style.transform = 'scale(0.8)';
        
        if (day === 6) {
            dateCell.classList.add('highlighted');
            dateCell.title = '🎉 Юбилей - 6 февраля 2025 года';
        }
        
        dateCell.addEventListener('click', function() {
            handleDateClick(this, day);
        });
        
        calendarDates.appendChild(dateCell);
    }
    
    // Анимация появления календаря
    if (calendarSection) {
        setTimeout(() => {
            calendarSection.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
            calendarSection.style.opacity = '1';
            calendarSection.style.transform = 'translateY(0)';
            
            // Анимация дат после появления контейнера
            setTimeout(animateDateCells, 300);
        }, 100);
    }
    
    calendarInitialized = true;
}

function animateDateCells() {
    const dateCells = document.querySelectorAll('.date-cell:not(.empty)');
    
    dateCells.forEach((cell, index) => {
        const row = Math.floor(index / 7);
        const delay = row * 0.1 + 0.3;
        
        setTimeout(() => {
            cell.style.transition = 'all 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
            cell.style.opacity = '1';
            cell.style.transform = 'scale(1)';
            
            // Пульсация для 6 февраля
            if (cell.classList.contains('highlighted')) {
                setTimeout(() => {
                    cell.style.animation = 'pulseHeartbeat 2s ease-in-out infinite';
                }, 500);
            }
        }, delay * 1000);
    });
}

function handleDateClick(element, day) {
    if (day === 6) {
        celebrateSpecialDate(element);
    } else {
        element.style.background = 'rgba(212, 175, 55, 0.25)';
        element.style.color = '#fff';
        
        setTimeout(() => {
            element.style.background = '';
            element.style.color = '';
        }, 1000);
    }
}

function celebrateSpecialDate(element) {
    // Эффект конфетти и анимация
    const originalAnimation = element.style.animation;
    element.style.animation = 'none';
    element.style.transform = 'scale(1.2)';
    
    // Создаем конфетти (упрощенная версия)
    createConfetti(element);
    
    setTimeout(() => {
        element.style.transform = '';
        element.style.animation = originalAnimation || 'pulseHeartbeat 2s ease-in-out infinite';
    }, 1000);
}

function createConfetti(element) {
    const rect = element.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const colors = ['#D4AF37', '#ff6b6b', '#4ecdc4', '#45b7d1'];
    
    for (let i = 0; i < 8; i++) {
        const confetti = document.createElement('div');
        confetti.style.cssText = `
            position: fixed;
            width: 8px;
            height: 8px;
            background: ${colors[Math.floor(Math.random() * colors.length)]};
            border-radius: 50%;
            pointer-events: none;
            z-index: 1000;
            left: ${centerX}px;
            top: ${centerY}px;
            opacity: 0;
        `;
        
        document.body.appendChild(confetti);
        
        const angle = Math.random() * Math.PI * 2;
        const distance = 40 + Math.random() * 60;
        
        setTimeout(() => {
            confetti.style.transition = 'all 0.8s ease-out';
            confetti.style.opacity = '0.8';
            confetti.style.transform = `
                translate(${Math.cos(angle) * distance}px, ${Math.sin(angle) * distance}px)
                scale(0)
            `;
            confetti.style.opacity = '0';
            
            setTimeout(() => confetti.remove(), 900);
        }, 10);
    }
}