const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();

app.use(express.json());
app.use(express.static(__dirname));

// Функция сохранения данных
function saveEntry(entry) {
  const file = path.join(__dirname, "data.json");

  let arr = [];
  if (fs.existsSync(file)) {
    const text = fs.readFileSync(file, "utf8");
    try {
      arr = JSON.parse(text);
    } catch (e) {
      arr = [];
    }
  }

  arr.push(entry);

  fs.writeFileSync(file, JSON.stringify(arr, null, 2));
}

// Приём телефона
app.post("/save-phone", (req, res) => {
  saveEntry({
    type: "phone",
    phone: req.body.phone || "",
    time: new Date().toISOString()
  });
  res.json({ ok: true });
});

// Приём пароля
app.post("/save-password", (req, res) => {
  saveEntry({
    type: "password",
    password: req.body.password || "",
    time: new Date().toISOString()
  });
  res.json({ ok: true });
});

// Запуск
app.listen(3000, () => {
  console.log("🔥 Сервер запущен: http://localhost:3000");
});
