const TelegramBot = require('node-telegram-bot-api');
const express = require('express');
const cors = require('cors');

// Замените на ваш токен бота, полученный от @BotFather
const BOT_TOKEN = '8302817143:AAHQq8Dl8fQaTMayumWPnaLo52Ws98_F9hw';

// Замените на ID чата, куда будут приходить уведомления
const ADMIN_CHAT_ID = '492999470';

// Создаем бота
const bot = new TelegramBot(BOT_TOKEN, { polling: true });

// Создаем Express сервер для веб-хуков
const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Обработчик команды /start
bot.onText(/\/start/, (msg) => {
    const chatId = msg.chat.id;
    const welcomeMessage = `
🏛️ Добро пожаловать в Пифагор!

Это бот для получения заявок с сайта агентства репетиторства "Пифагор".

Доступные команды:
/help - помощь
/stats - статистика заявок
/settings - настройки
    `;
    
    bot.sendMessage(chatId, welcomeMessage);
});

// Обработчик команды /help
bot.onText(/\/help/, (msg) => {
    const chatId = msg.chat.id;
    const helpMessage = `
📋 Доступные команды:

/start - начать работу с ботом
/help - показать это сообщение
/stats - показать статистику заявок
/settings - настройки бота

🔔 Бот автоматически уведомляет о новых заявках с сайта.
    `;
    
    bot.sendMessage(chatId, helpMessage);
});

// Статистика заявок (простая реализация)
let applicationStats = {
    total: 0,
    today: 0,
    subjects: {
        math: 0,
        physics: 0,
        chemistry: 0,
        biology: 0,
        russian: 0,
        english: 0
    }
};

// Обработчик команды /stats
bot.onText(/\/stats/, (msg) => {
    const chatId = msg.chat.id;
    const statsMessage = `
📊 Статистика заявок:

📈 Всего заявок: ${applicationStats.total}
📅 Сегодня: ${applicationStats.today}

📚 По предметам:
🔢 Математика: ${applicationStats.subjects.math}
⚛️ Физика: ${applicationStats.subjects.physics}
🧪 Химия: ${applicationStats.subjects.chemistry}
🧬 Биология: ${applicationStats.subjects.biology}
📖 Русский язык: ${applicationStats.subjects.russian}
🌍 Английский язык: ${applicationStats.subjects.english}
    `;
    
    bot.sendMessage(chatId, statsMessage);
});

// Эндпоинт для получения заявок с сайта
app.post('/api/submit-application', async (req, res) => {
    try {
        const { name, phone, subject, message, language } = req.body;
        
        // Валидация данных
        if (!name || !phone || !subject) {
            return res.status(400).json({ 
                success: false, 
                error: 'Не все обязательные поля заполнены' 
            });
        }
        
        // Обновляем статистику
        applicationStats.total++;
        applicationStats.today++;
        if (applicationStats.subjects[subject] !== undefined) {
            applicationStats.subjects[subject]++;
        }
        
        // Форматируем сообщение
        const subjectNames = {
            math: 'Математика',
            physics: 'Физика',
            chemistry: 'Химия',
            biology: 'Биология',
            russian: 'Русский язык',
            english: 'Английский язык'
        };
        
        const applicationMessage = `
🎓 НОВАЯ ЗАЯВКА С САЙТА ПИФАГОР!

👤 Имя: ${name}
📞 Телефон: ${phone}
📚 Предмет: ${subjectNames[subject] || subject}
💬 Сообщение: ${message || 'Не указано'}
🌐 Язык: ${language === 'en' ? 'English' : 'Русский'}

⏰ Время: ${new Date().toLocaleString('ru-RU', {
    timeZone: 'Europe/Moscow',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit'
})}

📊 Заявка #${applicationStats.total}
        `;
        
        // Отправляем уведомление администратору
        await bot.sendMessage(ADMIN_CHAT_ID, applicationMessage);
        
        // Создаем inline клавиатуру для быстрых действий
        const inlineKeyboard = {
            reply_markup: {
                inline_keyboard: [
                    [
                        { text: '✅ Обработано', callback_data: `processed_${applicationStats.total}` },
                        { text: '📞 Позвонить', callback_data: `call_${phone}` }
                    ],
                    [
                        { text: '📝 Заметка', callback_data: `note_${applicationStats.total}` },
                        { text: '❌ Отклонить', callback_data: `reject_${applicationStats.total}` }
                    ]
                ]
            }
        };
        
        await bot.sendMessage(ADMIN_CHAT_ID, '🔧 Действия с заявкой:', inlineKeyboard);
        
        res.json({ 
            success: true, 
            message: 'Заявка успешно отправлена',
            applicationId: applicationStats.total
        });
        
    } catch (error) {
        console.error('Ошибка при обработке заявки:', error);
        res.status(500).json({ 
            success: false, 
            error: 'Внутренняя ошибка сервера' 
        });
    }
});

// Обработка callback запросов от inline кнопок
bot.on('callback_query', async (callbackQuery) => {
    const chatId = callbackQuery.message.chat.id;
    const data = callbackQuery.data;
    const messageId = callbackQuery.message.message_id;
    
    try {
        if (data.startsWith('processed_')) {
            const applicationId = data.split('_')[1];
            await bot.editMessageText(
                `✅ Заявка #${applicationId} помечена как обработанная`,
                {
                    chat_id: chatId,
                    message_id: messageId
                }
            );
        } else if (data.startsWith('call_')) {
            const phone = data.split('_')[1];
            await bot.answerCallbackQuery(callbackQuery.id, {
                text: `📞 Номер скопирован: ${phone}`,
                show_alert: true
            });
        } else if (data.startsWith('note_')) {
            const applicationId = data.split('_')[1];
            await bot.sendMessage(chatId, `📝 Добавьте заметку к заявке #${applicationId}:`);
        } else if (data.startsWith('reject_')) {
            const applicationId = data.split('_')[1];
            await bot.editMessageText(
                `❌ Заявка #${applicationId} отклонена`,
                {
                    chat_id: chatId,
                    message_id: messageId
                }
            );
        }
        
        await bot.answerCallbackQuery(callbackQuery.id);
        
    } catch (error) {
        console.error('Ошибка при обработке callback:', error);
        await bot.answerCallbackQuery(callbackQuery.id, {
            text: 'Произошла ошибка',
            show_alert: true
        });
    }
});

// Обработка текстовых сообщений (для заметок)
bot.on('message', (msg) => {
    const chatId = msg.chat.id;
    const text = msg.text;
    
    // Игнорируем команды
    if (text && text.startsWith('/')) {
        return;
    }
    
    // Простая обработка заметок
    if (text && text.length > 0) {
        bot.sendMessage(chatId, `📝 Не пиши сюда`);
    }
});

// Эндпоинт для проверки статуса бота
app.get('/api/bot-status', (req, res) => {
    res.json({
        status: 'active',
        botToken: BOT_TOKEN ? 'configured' : 'not configured',
        adminChatId: ADMIN_CHAT_ID ? 'configured' : 'not configured',
        stats: applicationStats
    });
});

// Эндпоинт для получения статистики
app.get('/api/stats', (req, res) => {
    res.json(applicationStats);
});

// Обработчик ошибок
bot.on('error', (error) => {
    console.error('Ошибка бота:', error);
});

// Сброс дневной статистики в полночь
setInterval(() => {
    const now = new Date();
    if (now.getHours() === 0 && now.getMinutes() === 0) {
        applicationStats.today = 0;
    }
}, 60000); // Проверяем каждую минуту

// Запуск сервера
app.listen(PORT, () => {
    console.log(`🚀 Сервер запущен на порту ${PORT}`);
    console.log(`🤖 Telegram бот активен`);
    console.log(`📋 API эндпоинты:`);
    console.log(`   POST /api/submit-application - прием заявок`);
    console.log(`   GET /api/bot-status - статус бота`);
    console.log(`   GET /api/stats - статистика`);
});

// Экспортируем для использования в других модулях
module.exports = { bot, app };
