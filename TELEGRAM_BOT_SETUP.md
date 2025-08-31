# Настройка Telegram Бота для Пифагор

## 1. Создание бота в Telegram

### Шаг 1: Создание бота
1. Найдите бота @BotFather в Telegram
2. Отправьте команду `/newbot`
3. Придумайте имя для бота (например: "Пифагор Заявки")
4. Придумайте username (например: "pifagor_applications_bot")
5. Сохраните токен, который выдаст BotFather

### Шаг 2: Получение Chat ID
1. Добавьте бота в группу или напишите ему лично
2. Отправьте любое сообщение боту
3. Откройте в браузере: `https://api.telegram.org/bot<ВАШ_ТОКЕН>/getUpdates`
4. Найдите "chat":{"id": ЧИСЛО} - это ваш Chat ID

## 2. Установка и запуск

### Установка зависимостей
```bash
npm install
```

### Настройка токенов
Откройте файл `telegram-bot.js` и замените:
- `YOUR_BOT_TOKEN_HERE` на ваш токен от BotFather
- `YOUR_CHAT_ID_HERE` на ваш Chat ID

### Запуск бота
```bash
# Обычный запуск
npm start

# Запуск в режиме разработки (с автоперезагрузкой)
npm run dev
```

## 3. Интеграция с сайтом

### Обновление JavaScript
В файле `script.js` найдите функцию `submitForm` и замените её на:

```javascript
async function submitForm(formData) {
    const submitBtn = document.querySelector('.submit-btn');
    const originalText = submitBtn.textContent;
    
    submitBtn.textContent = currentLang === 'ru' ? 'Отправляется...' : 'Sending...';
    submitBtn.disabled = true;
    
    try {
        const response = await fetch('http://localhost:3000/api/submit-application', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                name: formData.name,
                phone: formData.phone,
                subject: formData.subject,
                message: formData.message,
                language: currentLang
            })
        });
        
        const result = await response.json();
        
        if (result.success) {
            alert(currentLang === 'ru' 
                ? 'Заявка отправлена! Мы свяжемся с вами в ближайшее время.' 
                : 'Application sent! We will contact you shortly.');
            contactForm.reset();
        } else {
            throw new Error(result.error);
        }
        
    } catch (error) {
        console.error('Ошибка отправки:', error);
        alert(currentLang === 'ru' 
            ? 'Произошла ошибка. Попробуйте позже.' 
            : 'An error occurred. Please try again later.');
    } finally {
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
    }
}
```

## 4. Команды бота

После запуска бот поддерживает следующие команды:

- `/start` - начать работу с ботом
- `/help` - помощь по командам
- `/stats` - статистика заявок
- `/settings` - настройки (планируется)

## 5. Функции бота

### Уведомления о заявках
Бот автоматически отправляет уведомления о новых заявках с сайта, включая:
- Имя клиента
- Номер телефона
- Выбранный предмет
- Сообщение (если есть)
- Время подачи заявки
- Язык сайта

### Быстрые действия
К каждой заявке прикрепляются кнопки для быстрых действий:
- ✅ Обработано
- 📞 Позвонить
- 📝 Заметка
- ❌ Отклонить

### Статистика
Бот ведет статистику заявок:
- Общее количество
- Количество за сегодня
- Разбивка по предметам

## 6. Деплой на сервер

### Для деплоя на VPS/сервер:

1. Установите Node.js на сервер
2. Склонируйте проект
3. Установите зависимости: `npm install`
4. Настройте systemd сервис или используйте PM2
5. Настройте nginx для проксирования (если нужно)

### Пример systemd сервиса:
```ini
[Unit]
Description=Pifagor Telegram Bot
After=network.target

[Service]
Type=simple
User=www-data
WorkingDirectory=/path/to/your/project
ExecStart=/usr/bin/node telegram-bot.js
Restart=on-failure

[Install]
WantedBy=multi-user.target
```

## 7. Безопасность

⚠️ **Важно:**
- Никогда не публикуйте токен бота в открытом доступе
- Используйте переменные окружения для токенов в продакшене
- Настройте HTTPS для API эндпоинтов
- Ограничьте доступ к боту только нужным пользователям

## 8. Дополнительные возможности

### Планируемые функции:
- Автоответы клиентам
- Интеграция с CRM
- Экспорт статистики
- Напоминания о необработанных заявках
- Шаблоны ответов

### API эндпоинты:
- `POST /api/submit-application` - прием заявок
- `GET /api/bot-status` - статус бота
- `GET /api/stats` - получение статистики

## Поддержка

Если у вас возникли вопросы по настройке бота, обратитесь к документации Telegram Bot API или создайте issue в репозитории проекта.
