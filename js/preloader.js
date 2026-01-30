// preloader.js
document.addEventListener('DOMContentLoaded', function () {
  const textElement = document.querySelector('.preloader-text');
  const text = 'ПРИГЛАШЕНИЕ НА ЮБИЛЕЙ';

  // Скрываем календарь и таймер сразу при загрузке
  const calendarSection = document.querySelector('.calendar-section');
  const timerSection = document.querySelector('.timer-section');

  if (calendarSection) {
    calendarSection.style.display = 'none';
    calendarSection.style.opacity = '0';
    calendarSection.style.visibility = 'hidden';
  }

  // if (timerSection) {
  //   // Важно: НЕ используем display: 'none' здесь
  //   // Используем только opacity и visibility
  //   timerSection.style.opacity = '0';
  //   timerSection.style.visibility = 'hidden';
  //   timerSection.style.transform = 'translateY(30px)';
  //   timerSection.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
  // }

  // Функция анимации текста прелоадера
  function textDelay(el, text) {
    const words = text.split(' ');
    let wordIndex = 0;
    let charIndex = 0;

    function addNextChar() {
      if (wordIndex < words.length) {
        if (charIndex === 0 && wordIndex > 0) {
          el.innerHTML += '<br>';
        }

        if (charIndex < words[wordIndex].length) {
          el.innerHTML += words[wordIndex][charIndex];
          charIndex++;
          setTimeout(addNextChar, 100);
        } else {
          wordIndex++;
          charIndex = 0;

          if (wordIndex < words.length) {
            el.innerHTML += ' ';
            setTimeout(addNextChar, 100);
          }
        }
      }
    }

    el.innerHTML = '';
    addNextChar();
  }

  // Запускаем анимацию текста прелоадера
  textDelay(textElement, text);

  // Получаем элементы
  const preloader = document.querySelector('.preloader');
  const mainContent = document.getElementById('mainContent');
  const preloaderButton = document.querySelector('.preloader-button');
  const convertImage = preloaderButton.querySelector('img');
  const marqueeContainer = document.querySelector('.marquee-container');

  // Функция для плавного показа календаря
  function showCalendarWithAnimation() {
    const calendarSection = document.querySelector('.calendar-section');
    if (!calendarSection) return;

    // Сначала показываем элемент
    calendarSection.style.display = 'block';
    calendarSection.style.visibility = 'visible';

    // Даем браузеру время на отрисовку
    setTimeout(() => {
      calendarSection.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
      calendarSection.style.opacity = '1';
      calendarSection.style.transform = 'translateY(0)';

      // После появления контейнера инициализируем календарь
      setTimeout(() => {
        if (typeof initCalendar === 'function') {
          initCalendar();
        }
      }, 300);
    }, 10);
  }

  // Функция перехода на основной контент
  function openInvitation() {
    // 1. Отключаем кнопку от повторных нажатий
    preloaderButton.style.pointerEvents = 'none';
    preloaderButton.style.cursor = 'default';

    // 2. Останавливаем бегущую строку
    if (marqueeContainer) {
      marqueeContainer.style.animationPlayState = 'paused';
    }

    // 3. Анимация исчезновения конверта
    if (convertImage) {
      convertImage.style.transition = 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1)';
      convertImage.style.transform = 'scale(0.8) translateY(20px)';
      convertImage.style.opacity = '0';
      convertImage.style.filter = 'blur(5px)';
    }

    // 4. Анимация исчезновения текста прелоадера
    setTimeout(() => {
      if (textElement) {
        textElement.style.transition = 'all 0.6s ease';
        textElement.style.opacity = '0';
        textElement.style.transform = 'translateY(-20px)';
      }
    }, 200);

    // 5. Анимация исчезновения бегущей строки
    setTimeout(() => {
      if (marqueeContainer) {
        marqueeContainer.style.transition = 'all 0.6s ease';
        marqueeContainer.style.opacity = '0';
        marqueeContainer.style.transform = 'translateY(20px)';
      }
    }, 400);

    // 6. Скрываем весь прелоадер
    setTimeout(() => {
      preloader.style.transition = 'all 0.8s ease';
      preloader.style.opacity = '0';
      preloader.style.visibility = 'hidden';

      // 7. Показываем основной контент
      setTimeout(() => {
        mainContent.style.display = 'block';
        setTimeout(() => {
          mainContent.classList.add('show');

          // 8. Запускаем анимацию текста в основном контенте
          setTimeout(() => {
            // Проверяем, есть ли функция startMainTextAnimation (из main.js)
            if (typeof startMainTextAnimation === 'function') {
              startMainTextAnimation();
            }

            // 9. Через 1 секунду показываем календарь
            setTimeout(() => {
              // Показываем календарь
              showCalendarWithAnimation();

              // 10. Через 3 секунды запускаем таймер
              if (typeof window.startCountdownTimer === 'function') {
                window.startCountdownTimer();
              }
            }, 1000);
          }, 300);
        }, 50);
      }, 300);
    }, 800);
  }

  // Добавляем обработчик клика на кнопку-конверт
  preloaderButton.addEventListener('click', openInvitation);

  // Автоматическое открытие через 10 секунд (опционально)
  // setTimeout(openInvitation, 10000);
});