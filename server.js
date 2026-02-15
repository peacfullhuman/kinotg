
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const db = require('./db');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// Маршрут для получения данных пользователя
app.get('/user/:telegramId', (req, res) => {
  const telegramId = req.params.telegramId;
  
  db.get('SELECT * FROM users WHERE telegram_id = ?', [telegramId], (err, row) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json(row || { message: 'Пользователь не найден' });
  });
});

// Маршрут для сохранения пользователя
app.post('/user', (req, res) => {
  const { telegram_id, username } = req.body;
  
  db.run(
    'INSERT OR REPLACE INTO users (telegram_id, username) VALUES (?, ?)',
    [telegram_id, username],
    function(err) {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      res.json({ id: this.lastID, telegram_id, username });
    }
  );
});

app.listen(PORT, () => {
  console.log(`Сервер запущен на порту ${PORT}`);
});