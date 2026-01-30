// Анимация текста в основном контенте
function startMainTextAnimation() {
    const inviteTextElement = document.querySelector('.main-invite-text');
    if (!inviteTextElement) return;
    
    // Текст для анимации
    const text = 'Приглашаю вас на свой Юбилей!';
    
    // Очищаем элемент
    inviteTextElement.innerHTML = '';
    inviteTextElement.style.opacity = '0';
    inviteTextElement.style.transform = 'translateY(30px)';
    
    // Показываем элемент
    setTimeout(() => {
        inviteTextElement.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
        inviteTextElement.style.opacity = '1';
        inviteTextElement.style.transform = 'translateY(0)';
        
        // Запускаем анимацию набора текста
        setTimeout(() => {
            typeInvitationText(inviteTextElement, text);
        }, 500);
    }, 300);
}

// Функция анимации набора текста (С ИСПРАВЛЕНИЕМ РЕЗКИХ ПРОБЕЛОВ)
function typeInvitationText(element, text, speed = 90) {
    // Создаем контейнер для текста
    const textContainer = document.createElement('div');
    textContainer.className = 'invitation-text-content';
    textContainer.style.cssText = `
        display: inline-block;
        text-align: center;
        line-height: 1.4;
    `;
    element.appendChild(textContainer);
    
    // Разбиваем текст на слова (сохраняем пробелы и пунктуацию)
    const words = [];
    let currentWord = '';
    
    for (let i = 0; i < text.length; i++) {
        const char = text[i];
        
        // Если это пробел или знак препинания (кроме букв и цифр)
        if (char === ' ' || /[.,!?;:]/.test(char)) {
            if (currentWord) {
                words.push(currentWord);
                currentWord = '';
            }
            words.push(char); // Добавляем пробел или знак препинания как отдельный элемент
        } else {
            currentWord += char;
        }
    }
    
    // Добавляем последнее слово, если есть
    if (currentWord) {
        words.push(currentWord);
    }
    
    let wordIndex = 0;
    
    function addNextWord() {
        if (wordIndex < words.length) {
            const currentItem = words[wordIndex];
            
            // Если это пробел
            if (currentItem === ' ') {
                const spaceSpan = document.createElement('span');
                spaceSpan.innerHTML = '&nbsp;';
                spaceSpan.className = 'text-space';
                spaceSpan.style.cssText = `
                    display: inline-block;
                    width: 0.3em;
                `;
                textContainer.appendChild(spaceSpan);
                wordIndex++;
                setTimeout(addNextWord, 50); // Короткая задержка для пробела
            }
            // Если это знак препинания
            else if (/[.,!?;:]/.test(currentItem)) {
                const punctuationSpan = document.createElement('span');
                punctuationSpan.className = 'text-punctuation';
                punctuationSpan.textContent = currentItem;
                punctuationSpan.style.cssText = `
                    display: inline-block;
                    opacity: 0;
                    transform: scale(0.8);
                `;
                textContainer.appendChild(punctuationSpan);
                
                // Анимация появления знака препинания
                setTimeout(() => {
                    punctuationSpan.style.transition = 'all 0.3s ease';
                    punctuationSpan.style.opacity = '1';
                    punctuationSpan.style.transform = 'scale(1)';
                }, 10);
                
                wordIndex++;
                setTimeout(addNextWord, 150); // Задержка для знака препинания
            }
            // Если это слово
            else {
                // Создаем контейнер для слова
                const wordContainer = document.createElement('span');
                wordContainer.className = 'word-container';
                wordContainer.style.cssText = `
                    display: inline-block;
                    margin: 0 2px;
                    white-space: nowrap;
                `;
                textContainer.appendChild(wordContainer);
                
                // Добавляем буквы слова
                for (let i = 0; i < currentItem.length; i++) {
                    const letterSpan = document.createElement('span');
                    letterSpan.className = 'invitation-letter';
                    letterSpan.textContent = currentItem[i];
                    letterSpan.style.cssText = `
                        display: inline-block;
                        opacity: 0;
                        transform: translateY(15px);
                    `;
                    
                    wordContainer.appendChild(letterSpan);
                    
                    // Анимация появления буквы с задержкой
                    setTimeout((letter) => {
                        letter.style.transition = 'all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
                        letter.style.opacity = '1';
                        letter.style.transform = 'translateY(0)';
                        
                        // Эффект при наведении на букву
                        letter.addEventListener('mouseenter', function() {
                            this.style.transform = 'translateY(-5px) scale(1.1)';
                            this.style.color = '#fff';
                            this.style.textShadow = '0 0 15px rgba(212, 175, 55, 0.8)';
                        });
                        
                        letter.addEventListener('mouseleave', function() {
                            this.style.transform = 'translateY(0) scale(1)';
                            this.style.color = '';
                            this.style.textShadow = '';
                        });
                    }, i * speed, letterSpan);
                }
                
                wordIndex++;
                
                // Задержка перед следующим словом
                setTimeout(addNextWord, currentItem.length * speed + 200);
            }
        } else {
            // Весь текст набран
            setTimeout(() => {
                addTextEffects(textContainer);
                addDecoration(element);
            }, 500);
        }
    }
    
    // Запускаем анимацию
    addNextWord();
}

// Альтернативный вариант: Более простая анимация по словам целиком
function typeInvitationTextSimple(element, text, speed = 150) {
    const textContainer = document.createElement('div');
    textContainer.className = 'invitation-text-content';
    textContainer.style.cssText = `
        display: inline-block;
        text-align: center;
        line-height: 1.4;
    `;
    element.appendChild(textContainer);
    
    const words = text.split(' ');
    
    words.forEach((word, wordIndex) => {
        // Создаем контейнер для слова
        const wordContainer = document.createElement('span');
        wordContainer.className = 'word-container';
        wordContainer.style.cssText = `
            display: inline-block;
            opacity: 0;
            transform: translateY(20px);
            margin-right: ${wordIndex < words.length - 1 ? '0.5em' : '0'};
        `;
        
        // Добавляем буквы слова
        for (let i = 0; i < word.length; i++) {
            const letterSpan = document.createElement('span');
            letterSpan.className = 'invitation-letter';
            letterSpan.textContent = word[i];
            letterSpan.style.cssText = `
                display: inline-block;
                opacity: 0;
                transform: translateY(10px);
            `;
            wordContainer.appendChild(letterSpan);
        }
        
        textContainer.appendChild(wordContainer);
        
        // Анимация появления слова целиком
        setTimeout(() => {
            wordContainer.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
            wordContainer.style.opacity = '1';
            wordContainer.style.transform = 'translateY(0)';
            
            // Анимация букв внутри слова
            const letters = wordContainer.querySelectorAll('.invitation-letter');
            letters.forEach((letter, letterIndex) => {
                setTimeout(() => {
                    letter.style.transition = 'all 0.3s ease';
                    letter.style.opacity = '1';
                    letter.style.transform = 'translateY(0)';
                }, letterIndex * 80);
            });
            
            // Добавляем пробел после слова (кроме последнего)
            if (wordIndex < words.length - 1) {
                setTimeout(() => {
                    const spaceSpan = document.createElement('span');
                    spaceSpan.innerHTML = '&nbsp;';
                    spaceSpan.className = 'text-space';
                    textContainer.appendChild(spaceSpan);
                }, word.length * 80);
            }
        }, wordIndex * 500);
        
        // После последнего слова добавляем эффекты
        if (wordIndex === words.length - 1) {
            setTimeout(() => {
                addTextEffects(textContainer);
                addDecoration(element);
            }, wordIndex * 500 + 1000);
        }
    });
}

// Третий вариант: Анимация как в прелоадере (по буквам, но с правильными пробелами)
function typeInvitationTextLikePreloader(element, text, speed = 100) {
    const textContainer = document.createElement('div');
    textContainer.className = 'invitation-text-content';
    element.appendChild(textContainer);
    
    let i = 0;
    const cursor = document.createElement('span');
    cursor.className = 'typing-cursor';
    cursor.textContent = '|';
    cursor.style.cssText = `
        display: inline-block;
        animation: blink 1s infinite;
        color: #D4AF37;
        font-weight: bold;
        margin-left: 2px;
    `;
    
    function typeChar() {
        if (i < text.length) {
            // Получаем текущий символ
            const char = text.charAt(i);
            
            // Если это пробел
            if (char === ' ') {
                const spaceSpan = document.createElement('span');
                spaceSpan.innerHTML = '&nbsp;';
                spaceSpan.className = 'text-space';
                
                // Вставляем пробел перед курсором
                textContainer.insertBefore(spaceSpan, cursor);
            } 
            // Если это знак препинания
            else if (/[.,!?;:]/.test(char)) {
                const punctuationSpan = document.createElement('span');
                punctuationSpan.className = 'text-punctuation';
                punctuationSpan.textContent = char;
                punctuationSpan.style.cssText = `
                    display: inline-block;
                    opacity: 0;
                `;
                
                textContainer.insertBefore(punctuationSpan, cursor);
                
                // Анимация появления знака препинания
                setTimeout(() => {
                    punctuationSpan.style.transition = 'opacity 0.2s ease';
                    punctuationSpan.style.opacity = '1';
                }, 10);
            }
            // Если это буква
            else {
                const letterSpan = document.createElement('span');
                letterSpan.className = 'invitation-letter';
                letterSpan.textContent = char;
                letterSpan.style.cssText = `
                    display: inline-block;
                    opacity: 0;
                    transform: translateY(10px);
                `;
                
                textContainer.insertBefore(letterSpan, cursor);
                
                // Анимация появления буквы
                setTimeout(() => {
                    letterSpan.style.transition = 'all 0.3s ease';
                    letterSpan.style.opacity = '1';
                    letterSpan.style.transform = 'translateY(0)';
                }, 10);
            }
            
            i++;
            
            // Задержка для следующего символа
            const delay = speed + (char === ' ' ? 50 : Math.random() * 40);
            setTimeout(typeChar, delay);
        } else {
            // Убираем курсор
            setTimeout(() => {
                cursor.style.animation = 'none';
                cursor.style.opacity = '0';
                cursor.style.transition = 'opacity 0.5s ease';
                
                setTimeout(() => {
                    cursor.remove();
                    addTextEffects(textContainer);
                    addDecoration(element);
                }, 500);
            }, 500);
        }
    }
    
    // Добавляем курсор в конец
    textContainer.appendChild(cursor);
    
    // Запускаем анимацию
    typeChar();
}

// Дополнительные эффекты после набора текста
function addTextEffects(textContainer) {
    // Подсветка всего текста
    textContainer.style.transition = 'all 1s ease';
    textContainer.style.textShadow = '0 0 20px rgba(212, 175, 55, 0.4)';
    
    // Анимация "пульсации" букв
    const letters = textContainer.querySelectorAll('.invitation-letter');
    letters.forEach((letter, index) => {
        setTimeout(() => {
            letter.style.transition = 'all 0.4s ease';
            letter.style.transform = 'translateY(-3px)';
            letter.style.color = '#fff';
            
            setTimeout(() => {
                letter.style.transform = 'translateY(0)';
                letter.style.color = '#D4AF37';
            }, 400);
        }, index * 80);
    });
}

// Добавление декоративных элементов
function addDecoration(element) {
    // Создаем декоративные линии
    const topLine = document.createElement('div');
    topLine.className = 'decoration-line top-line';
    topLine.style.cssText = `
        width: 0;
        height: 2px;
        background: linear-gradient(90deg, transparent, #D4AF37, transparent);
        margin: 30px auto 20px;
        opacity: 0;
        transition: all 1s ease 0.3s;
    `;
    
    const bottomLine = document.createElement('div');
    bottomLine.className = 'decoration-line bottom-line';
    bottomLine.style.cssText = `
        width: 0;
        height: 2px;
        background: linear-gradient(90deg, transparent, #D4AF37, transparent);
        margin: 20px auto 30px;
        opacity: 0;
        transition: all 1s ease 0.5s;
    `;
    
    // Вставляем линии вокруг текста
    const textContent = element.querySelector('.invitation-text-content');
    element.insertBefore(topLine, textContent);
    element.appendChild(bottomLine);
    
    // Анимация появления линий
    setTimeout(() => {
        topLine.style.width = '300px';
        topLine.style.opacity = '0.7';
        
        setTimeout(() => {
            bottomLine.style.width = '300px';
            bottomLine.style.opacity = '0.7';
        }, 200);
    }, 100);
}

// Добавляем CSS стили для анимации
function addTextAnimationStyles() {
    const style = document.createElement('style');
    style.textContent = `
        .main-invite-text {
            font-family: 'Playfair', serif;
            font-size: 2.8rem;
            color: #D4AF37;
            text-align: center;
            min-height: 200px;
            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: center;
        }
        
        .invitation-text-content {
            line-height: 1.4;
        }
        
        .word-container {
            display: inline-block;
            margin: 0 3px;
        }
        
        .invitation-letter {
            font-size: 1em;
            color: #D4AF37;
            transition: all 0.3s ease;
            display: inline-block;
        }
        
        .text-space {
            display: inline-block;
            width: 0.4em;
        }
        
        .text-punctuation {
            display: inline-block;
            transition: all 0.3s ease;
        }
        
        .decoration-line {
            max-width: 80%;
        }
        
        @keyframes blink {
            0%, 100% { opacity: 1; }
            50% { opacity: 0; }
        }
        
        /* Адаптивность */
        @media (max-width: 992px) {
            .main-invite-text {
                font-size: 2.4rem;
            }
        }
        
        @media (max-width: 768px) {
            .main-invite-text {
                font-size: 2rem;
            }
            
            .word-container {
                margin: 0 2px;
            }
            
            .decoration-line {
                max-width: 90%;
            }
        }
        
        @media (max-width: 480px) {
            .main-invite-text {
                font-size: 1.6rem;
            }
            
            .invitation-letter {
                margin: 0 1px;
            }
            
            .word-container {
                margin: 0 1px;
            }
        }
    `;
    document.head.appendChild(style);
}

// Инициализация при загрузке
document.addEventListener('DOMContentLoaded', function() {
    addTextAnimationStyles();
});

// В функции openInvitation из preloader.js вызывайте нужный вариант:
// Для первого варианта: typeInvitationText(inviteTextElement, text);
// Для второго варианта: typeInvitationTextSimple(inviteTextElement, text);
// Для третьего варианта: typeInvitationTextLikePreloader(inviteTextElement, text);













// Управление стрелочкой скролла
document.addEventListener('DOMContentLoaded', function() {
    // Создаем стрелочку если ее нет
    if (!document.querySelector('.scroll-down-arrow')) {
        createScrollArrow();
    }
    
    // Инициализируем стрелочку
    initScrollArrow();
});

function createScrollArrow() {
    const arrow = document.createElement('div');
    arrow.className = 'scroll-down-arrow';
    arrow.innerHTML = '<div class="scroll-down-icon">↓</div>';
    document.body.appendChild(arrow);
}

function initScrollArrow() {
    const scrollArrow = document.querySelector('.scroll-down-arrow');
    if (!scrollArrow) return;
    
    // Обработчик клика
    scrollArrow.addEventListener('click', function(e) {
        e.preventDefault();
        e.stopPropagation();
        
        // Анимация нажатия
        this.classList.add('clicked');
        setTimeout(() => {
            this.classList.remove('clicked');
        }, 300);
        
        // Плавный скролл на 100vh вниз
        const windowHeight = window.innerHeight;
        const currentScroll = window.pageYOffset || document.documentElement.scrollTop;
        
        window.scrollTo({
            top: currentScroll + windowHeight,
            behavior: 'smooth'
        });
    });
    
    // Скрываем стрелочку когда дошли до конца страницы
    window.addEventListener('scroll', function() {
        const windowHeight = window.innerHeight;
        const documentHeight = document.documentElement.scrollHeight;
        const currentScroll = window.pageYOffset || document.documentElement.scrollTop;
        
        // Если до конца осталось меньше 100vh, скрываем стрелочку
        if (currentScroll + windowHeight >= documentHeight - 100) {
            scrollArrow.style.opacity = '0';
            scrollArrow.style.visibility = 'hidden';
        } else {
            scrollArrow.style.opacity = '1';
            scrollArrow.style.visibility = 'visible';
        }
    });
    
    // Обновляем при ресайзе окна
    window.addEventListener('resize', function() {
        // Просто обновляем положение (фиксированное и так нормально)
    });
}

// Загрузка Яндекс.Карты
function initMap() {
    // Создаем контейнер для карты
    const mapContainer = document.getElementById('map-container');
    if (!mapContainer) return;
    
    // Создаем iframe с картой
    const iframe = document.createElement('iframe');
    iframe.src = 'https://yandex.ru/map-widget/v1/?um=constructor%3A59dee5cbf17a0ed8cad2638cbe8f902001114eb8c1dc166bd13300f04bbf57c8&lang=ru_RU&scroll=true';
    iframe.width = '100%';
    iframe.height = '100%';
    iframe.frameBorder = '0';
    iframe.allowFullscreen = true;
    iframe.title = 'Карта ресторана Династия';
    
    // Добавляем карту
    mapContainer.innerHTML = '';
    mapContainer.appendChild(iframe);
    
    // Адаптация карты под устройства
    adaptMapToDevice();
    
    // Адаптируем при ресайзе
    window.addEventListener('resize', adaptMapToDevice);
}

// Адаптация карты под устройства
function adaptMapToDevice() {
    const mapContainer = document.getElementById('map-container');
    const placeMap = document.querySelector('.place-map');
    
    if (!mapContainer || !placeMap) return;
    
    const screenWidth = window.innerWidth;
    
    // Настраиваем высоту карты в зависимости от ширины экрана
    if (screenWidth < 576) {
        placeMap.style.height = '300px';
    } else if (screenWidth < 768) {
        placeMap.style.height = '350px';
    } else if (screenWidth < 992) {
        placeMap.style.height = '400px';
    } else {
        placeMap.style.height = '505px';
    }
}

// Инициализация при загрузке
document.addEventListener('DOMContentLoaded', function() {
    // Ждем немного чтобы основной контент загрузился
    setTimeout(() => {
        initMap();
    }, 1000);
    
    // Анимация появления блока
    const placeSection = document.querySelector('.main-place');
    if (placeSection) {
        // Изначально скрываем
        placeSection.style.opacity = '0';
        placeSection.style.transform = 'translateY(50px)';
        
        // Показываем при скролле
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.transition = 'opacity 1s ease, transform 1s ease';
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                    
                    // Запускаем анимацию элементов внутри
                    animatePlaceElements();
                }
            });
        }, { threshold: 0.2 });
        
        observer.observe(placeSection);
    }
});

// Анимация элементов внутри блока
function animatePlaceElements() {
    const placeItems = document.querySelectorAll('.place-info-item');
    const placeMap = document.querySelector('.place-map');
    
    // Анимация информации
    placeItems.forEach((item, index) => {
        item.style.opacity = '0';
        item.style.transform = 'translateX(-20px)';
        
        setTimeout(() => {
            item.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            item.style.opacity = '1';
            item.style.transform = 'translateX(0)';
        }, index * 200 + 300);
    });
    
    // Анимация карты
    if (placeMap) {
        placeMap.style.opacity = '0';
        placeMap.style.transform = 'scale(0.9)';
        
        setTimeout(() => {
            placeMap.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
            placeMap.style.opacity = '1';
            placeMap.style.transform = 'scale(1)';
        }, 1000);
    }
}




























// survey.js - форма опроса с интеграцией в Telegram
(function() {
    // Конфигурация Telegram бота
    const BOT_TOKEN = 'bot8592639487:AAHWJtUg70PdBKNNfQA5y53CANvLfisNAW0'; // Замените на реальный токен
    const CHAT_ID = '-5057051747'; // Замените на ID чата
    
    // DOM элементы
    let form;
    let submitButton;
    let progressFill;
    let progressPercent;
    let charCount;
    
    // Инициализация при загрузке
    document.addEventListener('DOMContentLoaded', function() {
        initSurvey();
        setupEventListeners();
        updateProgress();
    });
    
    function initSurvey() {
        form = document.getElementById('surveyForm');
        submitButton = document.getElementById('submitButton');
        progressFill = document.getElementById('progressFill');
        progressPercent = document.getElementById('progressPercent');
        charCount = document.getElementById('charCount');
        
        // Настройка чекбоксов (только один активен)
        setupCheckboxes();
        
        // Изначально скрываем блок опроса
        const surveySection = document.querySelector('.main-survey');
        if (surveySection) {
            surveySection.style.opacity = '0';
            surveySection.style.transform = 'translateY(50px)';
            
            // Показываем при скролле
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.style.transition = 'opacity 1s ease, transform 1s ease';
                        entry.target.style.opacity = '1';
                        entry.target.style.transform = 'translateY(0)';
                        
                        // Анимация элементов
                        animateSurveyElements();
                    }
                });
            }, { threshold: 0.2 });
            
            observer.observe(surveySection);
        }
    }
    
    function setupEventListeners() {
        if (!form) return;
        
        // Отправка формы
        form.addEventListener('submit', handleSubmit);
        
        // Валидация в реальном времени
        form.addEventListener('input', function(e) {
            validateField(e.target);
            updateProgress();
        });
        
        // Изменение чекбоксов
        const checkboxes = form.querySelectorAll('input[type="checkbox"]');
        checkboxes.forEach(cb => {
            cb.addEventListener('change', function() {
                updateCheckboxes(this);
                updateProgress();
            });
        });
        
        // Счетчик символов для пожеланий
        const wishesTextarea = document.getElementById('wishes');
        if (wishesTextarea) {
            wishesTextarea.addEventListener('input', function() {
                const length = this.value.length;
                charCount.textContent = length;
                
                if (length > 500) {
                    this.value = this.value.substring(0, 500);
                    charCount.textContent = 500;
                }
                
                updateProgress();
            });
        }
        
        // Анимация при фокусе
        const inputs = form.querySelectorAll('.form-input, .form-textarea');
        inputs.forEach(input => {
            input.addEventListener('focus', function() {
                this.parentElement.classList.add('focused');
            });
            
            input.addEventListener('blur', function() {
                this.parentElement.classList.remove('focused');
                validateField(this);
            });
        });
    }
    
    function setupCheckboxes() {
        const attendanceYes = document.getElementById('attendanceYes');
        const attendanceNo = document.getElementById('attendanceNo');
        
        // Гарантируем что только один чекбокс выбран
        if (attendanceYes && attendanceNo) {
            attendanceYes.addEventListener('change', function() {
                if (this.checked) {
                    attendanceNo.checked = false;
                }
            });
            
            attendanceNo.addEventListener('change', function() {
                if (this.checked) {
                    attendanceYes.checked = false;
                }
            });
        }
    }
    
    function updateCheckboxes(changedCheckbox) {
        const checkboxes = form.querySelectorAll('input[name="attendance"]');
        
        if (changedCheckbox.checked) {
            checkboxes.forEach(cb => {
                if (cb !== changedCheckbox) {
                    cb.checked = false;
                }
            });
        }
    }
    
    function validateField(field) {
        const errorElement = field.parentElement.querySelector('.form-error');
        if (!errorElement) return true;
        
        let isValid = true;
        let errorMessage = '';
        
        // Очищаем предыдущие ошибки
        errorElement.textContent = '';
        
        // Валидация в зависимости от типа поля
        if (field.type === 'text' && field.id === 'name') {
            if (!field.value.trim()) {
                isValid = false;
                errorMessage = 'Пожалуйста, введите ваше имя';
            } else if (field.value.trim().length < 2) {
                isValid = false;
                errorMessage = 'Имя должно содержать минимум 2 символа';
            }
        }
        
        if (!isValid) {
            errorElement.textContent = errorMessage;
            field.style.borderColor = '#e74c3c';
        } else {
            field.style.borderColor = '';
        }
        
        return isValid;
    }
    
    function validateForm() {
        let isValid = true;
        
        // Валидация имени
        const nameInput = document.getElementById('name');
        if (!validateField(nameInput)) isValid = false;
        
        // Валидация присутствия
        const attendanceYes = document.getElementById('attendanceYes');
        const attendanceNo = document.getElementById('attendanceNo');
        if (!attendanceYes.checked && !attendanceNo.checked) {
            isValid = false;
            // Можно показать ошибку
        }
        
        return isValid;
    }
    
    async function handleSubmit(e) {
        e.preventDefault();
        
        if (!validateForm()) {
            showMessage('error', 'Пожалуйста, заполните обязательные поля');
            return;
        }
        
        // Получаем данные формы
        const formData = getFormData();
        
        // Показываем загрузку
        showMessage('loading', '');
        submitButton.disabled = true;
        
        try {
            // Отправляем в Telegram
            await sendToTelegram(formData);
            
            // Показываем успех
            showMessage('success', '');
            
            // Сбрасываем форму
            setTimeout(() => {
                form.reset();
                updateProgress();
                charCount.textContent = '0';
                submitButton.disabled = false;
                hideMessage('success');
            }, 3000);
            
        } catch (error) {
            console.error('Ошибка отправки:', error);
            showMessage('error', '');
            submitButton.disabled = false;
            
            // Прячем ошибку через 5 секунд
            setTimeout(() => {
                hideMessage('error');
            }, 5000);
        }
    }
    
    function getFormData() {
        const name = document.getElementById('name').value.trim();
        const attendance = document.getElementById('attendanceYes').checked ? 'Да' : 'Нет';
        const alcohol = form.querySelector('input[name="alcohol"]:checked').value;
        const wishes = document.getElementById('wishes').value.trim();
        
        // Преобразуем значение алкоголя в читаемый текст
        const alcoholText = {
            'wine': '🍷 Вино',
            'vodka': '🥃 Водка',
            'beer': '🍺 Пиво',
            'none': '🚫 Не употребляю'
        }[alcohol] || alcohol;
        
        return {
            name,
            attendance,
            alcohol: alcoholText,
            wishes: wishes || 'Нет пожеланий',
            timestamp: new Date().toLocaleString('ru-RU'),
            userAgent: navigator.userAgent
        };
    }
    
    async function sendToTelegram(data) {
        // Формируем сообщение для Telegram
        const message = `
🎉 *Новый ответ на приглашение!*

👤 *Имя:* ${data.name}
✅ *Присутствие:* ${data.attendance}
🍷 *Алкоголь:* ${data.alcohol}
💭 *Пожелания:* ${data.wishes}

⏰ *Время ответа:* ${data.timestamp}
🌐 *Устройство:* ${data.userAgent.includes('Mobile') ? 'Мобильное' : 'Десктоп'}
        `;
        
        // URL для отправки в Telegram
        const url = `https://api.telegram.org/bot8592639487:AAHWJtUg70PdBKNNfQA5y53CANvLfisNAW0/sendMessage`;
        
        const response = await fetch(url, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                chat_id: CHAT_ID,
                text: message,
                parse_mode: 'Markdown',
                disable_web_page_preview: true
            })
        });
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        return await response.json();
    }
    
    function showMessage(type, customMessage = '') {
        // Скрываем все сообщения
        hideAllMessages();
        
        const messageMap = {
            'success': document.getElementById('successMessage'),
            'error': document.getElementById('errorMessage'),
            'loading': document.getElementById('loadingMessage')
        };
        
        const messageElement = messageMap[type];
        if (messageElement) {
            if (customMessage) {
                messageElement.textContent = customMessage;
            }
            messageElement.style.display = 'block';
        }
    }
    
    function hideMessage(type) {
        const messageMap = {
            'success': document.getElementById('successMessage'),
            'error': document.getElementById('errorMessage'),
            'loading': document.getElementById('loadingMessage')
        };
        
        const messageElement = messageMap[type];
        if (messageElement) {
            messageElement.style.display = 'none';
        }
    }
    
    function hideAllMessages() {
        hideMessage('success');
        hideMessage('error');
        hideMessage('loading');
    }
    
    function updateProgress() {
        let filledFields = 0;
        const totalFields = 4; // Имя, присутствие, алкоголь, пожелания
        
        // Проверяем имя
        const nameValue = document.getElementById('name').value.trim();
        if (nameValue.length >= 2) filledFields++;
        
        // Проверяем присутствие
        const attendanceYes = document.getElementById('attendanceYes');
        const attendanceNo = document.getElementById('attendanceNo');
        if (attendanceYes.checked || attendanceNo.checked) filledFields++;
        
        // Алкоголь всегда выбран (по умолчанию стоит)
        filledFields++;
        
        // Пожелания не обязательны, но считаем если заполнены
        const wishesValue = document.getElementById('wishes').value.trim();
        if (wishesValue.length > 0) filledFields++;
        
        // Рассчитываем процент
        const percentage = Math.min(100, Math.round((filledFields / totalFields) * 100));
        
        // Обновляем индикатор
        if (progressFill) {
            progressFill.style.width = `${percentage}%`;
        }
        
        if (progressPercent) {
            progressPercent.textContent = `${percentage}%`;
        }
    }
    
    function animateSurveyElements() {
        const formGroups = document.querySelectorAll('.form-group');
        const submitButton = document.querySelector('.submit-button');
        const progressBar = document.querySelector('.survey-progress');
        
        // Анимация групп формы
        formGroups.forEach((group, index) => {
            group.style.opacity = '0';
            group.style.transform = 'translateY(20px)';
            
            setTimeout(() => {
                group.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
                group.style.opacity = '1';
                group.style.transform = 'translateY(0)';
            }, index * 200 + 300);
        });
        
        // Анимация кнопки
        if (submitButton) {
            submitButton.style.opacity = '0';
            submitButton.style.transform = 'scale(0.8)';
            
            setTimeout(() => {
                submitButton.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
                submitButton.style.opacity = '1';
                submitButton.style.transform = 'scale(1)';
            }, 1500);
        }
        
        // Анимация прогресс-бара
        if (progressBar) {
            progressBar.style.opacity = '0';
            
            setTimeout(() => {
                progressBar.style.transition = 'opacity 0.6s ease';
                progressBar.style.opacity = '1';
            }, 1800);
        }
    }
    
    // Альтернатива: отправка через Email если Telegram не работает
    function sendToEmail(data) {
        const subject = `Ответ на приглашение: ${data.name}`;
        const body = `
Имя: ${data.name}
Присутствие: ${data.attendance}
Алкоголь: ${data.alcohol}
Пожелания: ${data.wishes}

Время ответа: ${data.timestamp}
        `;
        
        window.location.href = `mailto:ваш-email@example.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
        return true;
    }
    
    // Экспортируем функции для глобального использования
    window.surveyUtils = {
        validateForm,
        getFormData,
        updateProgress
    };
})();