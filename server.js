const express = require('express');
const path = require('path');
const https = require('https');
const app = express();

app.use(express.json());
app.use(express.static(__dirname));

// Ваши точные данные Telegram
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
            'Content-Length': Buffer.byteLength(payload)
        }
    };

    const req = https.request(options, (res) => {
        res.on('data', (d) => {
            console.log('Ответ от TG:', d.toString());
        });
    });
    
    req.on('error', (err) => console.error('Ошибка отправки в ТГ:', err));
    req.write(payload);
    req.end();
}

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// Роут для фиксации открытия
app.post('/api/visit', (req, res) => {
    const { name } = req.body;
    sendTelegramNotification(`🔔 Внимание! ${name} открыл(а) ссылку-приглашение!`);
    res.sendStatus(200);
});

// Роут для фиксации кнопки
app.post('/api/answer', (req, res) => {
    const { name, answer } = req.body;
    sendTelegramNotification(`💌 ${name} ответил(а) на приглашение: "${answer}"`);
    res.sendStatus(200);
});


const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Сервер запущен на порту ${PORT}`));
