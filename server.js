const express = require('express');
const path = require('path');
const https = require('https'); // Используем стандартный модуль вместо fetch
const app = express();

app.use(express.json());
app.use(express.static(__dirname));

const TELEGRAM_TOKEN = '8818740837:AAHbqtAxkiaNWBvp96EpRQh4EIWCrRyvIWA'; 
const USER_ID = '606514748';

function sendTelegramNotification(text) {
    const payload = JSON.stringify({ chat_id: USER_ID, text: text });
    const options = {
        hostname: 'api.telegram.org',
        port: 443,
        path: `/bot${TELEGRAM_TOKEN}/sendMessage`,
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Content-Length': payload.length
        }
    };

    const req = https.request(options, (res) => {});
    req.on('error', (err) => console.error('Ошибка ТГ:', err));
    req.write(payload);
    req.end();
}

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

app.post('/api/visit', (req, res) => {
    sendTelegramNotification('🔔 Внимание! Она открыла ссылку-приглашение!');
    res.sendStatus(200);
});

app.post('/api/answer', (req, res) => {
    const { answer } = req.body;
    sendTelegramNotification(`💌 Получен ответ на приглашение: "${answer}"`);
    res.sendStatus(200);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Сервер запущен на порту ${PORT}`));
