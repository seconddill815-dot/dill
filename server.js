const express = require('express');
const path = require('path');
const app = express();

app.use(express.json());
app.use(express.static(__dirname));

// Ваши настроенные данные Telegram
const TELEGRAM_TOKEN = '8818740837:AAHbqtAxkiaNWBvp96EpRQh4EIWCrRyvIWA'; 
const USER_ID = '606514748';

async function sendTelegramNotification(text) {
    const url = `https://telegram.org{TELEGRAM_TOKEN}/sendMessage`;
    try {
        await fetch(url, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ chat_id: USER_ID, text: text })
        });
    } catch (err) {
        console.error('Ошибка отправки в ТГ:', err);
    }
}

// Главная страница
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// Роут для фиксации открытия
app.post('/api/visit', async (req, res) => {
    await sendTelegramNotification('🔔 Внимание! Она открыла ссылку-приглашение!');
    res.sendStatus(200);
});

// Роут для фиксации кнопки
app.post('/api/answer', async (req, res) => {
    const { answer } = req.body;
    await sendTelegramNotification(`💌 Получен ответ на приглашение: "${answer}"`);
    res.sendStatus(200);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Сервер запущен на порту ${PORT}`));
