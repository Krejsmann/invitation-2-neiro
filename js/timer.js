// timer.js - гарантированно работающий вариант
(function () {
  let timerInterval = null;
  let timerVisible = false;

  document.addEventListener('DOMContentLoaded', function () {
    // Инициализация при загрузке
    const timerSection = document.querySelector('.timer-section');
    
    if (timerSection) {
      // 1. Устанавливаем начальные стили
      timerSection.style.cssText = `
        opacity: 0;
        transform: translateY(30px);
        transition: opacity 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94), 
                    transform 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94);
        will-change: opacity, transform;
      `;
      
      console.log('Таймер подготовлен к показу');
    }
    
    // Запускаем таймер сразу (чтобы счет шел)
    startCountdown();

    // Функция для показа таймера
    window.startCountdownTimer = function () {
      console.log('Функция показа таймера вызвана');
      
      if (timerVisible) return; // уже показан
      
      setTimeout(() => {
        const timerSection = document.querySelector('.timer-section');
        if (timerSection && !timerVisible) {
          console.log('Показываем таймер!');
          
          // Показываем с анимацией
          timerSection.style.opacity = '1';
          timerSection.style.transform = 'translateY(0)';
          timerVisible = true;
        }
      }, 3000);
    };
  });

  function startCountdown() {
    console.log('Начинаем обратный отсчет...');
    
    const targetDate = new Date('2026-02-06T18:00:00+09:00');
    const daysElement = document.getElementById('timerDays');
    const hoursElement = document.getElementById('timerHours');
    const minutesElement = document.getElementById('timerMinutes');
    const secondsElement = document.getElementById('timerSeconds');

    function updateTimer() {
      const now = new Date();
      const diff = targetDate - now;

      if (diff <= 0) {
        if (daysElement) daysElement.textContent = '00';
        if (hoursElement) hoursElement.textContent = '00';
        if (minutesElement) minutesElement.textContent = '00';
        if (secondsElement) secondsElement.textContent = '00';
        if (timerInterval) clearInterval(timerInterval);
        return;
      }

      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((diff % (1000 * 60)) / 1000);

      const newValues = [
        formatNum(days),
        formatNum(hours),
        formatNum(minutes),
        formatNum(seconds)
      ];

      const elements = [daysElement, hoursElement, minutesElement, secondsElement];
      
      elements.forEach((el, index) => {
        if (el && el.textContent !== newValues[index]) {
          el.textContent = newValues[index];
        }
      });
    }

    function formatNum(num) {
      return num < 10 ? '0' + num : num;
    }

    // Обновляем сразу
    updateTimer();
    
    // Запускаем интервал
    if (timerInterval) clearInterval(timerInterval);
    timerInterval = setInterval(updateTimer, 1000);
  }
})();