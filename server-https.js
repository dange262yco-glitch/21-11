const fs = require("fs");
const path = require("path");
const express = require("express");
const https = require("https");

const app = express();

app.use(express.json());
app.use(express.static(__dirname));

// === HTTPS сертификаты mkcert ===
const options = {
  key: fs.readFileSync("localhost-key.pem"),
  cert: fs.readFileSync("localhost.pem")
};

// === Функция сохранения ===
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

// === API ===
app.post("/save-phone", (req, res) => {
  saveEntry({
    type: "phone",
    phone: req.body.phone || "",
    time: new Date().toISOString()
  });
  res.json({ ok: true });
});

app.post("/save-password", (req, res) => {
  saveEntry({
    type: "password",
    password: req.body.password || "",
    time: new Date().toISOString()
  });
  res.json({ ok: true });
});

// === HTTPS сервер ===
https.createServer(options, app).listen(3443, () => {
  console.log("✅ HTTPS сервер запущен: https://localhost:3443");
});
