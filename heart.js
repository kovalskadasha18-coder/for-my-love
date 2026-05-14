const canvas = document.getElementById('heart');
const ctx = canvas.getContext('2d');

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const fontSize = 14;
const points = [];
const insidePoints = [];

for (let t = 0; t < Math.PI * 2; t += 0.05) {
  const x = 16 * Math.pow(Math.sin(t), 3);
  const y = -(13 * Math.cos(t) - 5 * Math.cos(2*t) - 2 * Math.cos(3*t) - Math.cos(4*t));
  points.push({ x, y });
}

for (let t = 0; t < Math.PI * 2; t += 0.3) {
  for (let r = 0.3; r < 1; r += 0.15) {
    const x = 16 * Math.pow(Math.sin(t), 3) * r;
    const y = -(13 * Math.cos(t) - 5 * Math.cos(2*t) - 2 * Math.cos(3*t) - Math.cos(4*t)) * r;
    insidePoints.push({ x, y });
  }
}

let i = 0;
let j = 0;

function draw() {
  if (i >= points.length) {
    drawInside();
    return;
  }
  const scale = 18;
  const cx = canvas.width / 2;
  const cy = canvas.height / 2;
  ctx.font = `${fontSize}px serif`;
  ctx.fillStyle = `hsl(${Math.random() * 20 + 340}, 100%, 60%)`;
  ctx.fillText('I love you', cx + points[i].x * scale, cy + points[i].y * scale);
  i++;
  setTimeout(draw, 30);
}

function drawInside() {
  if (j >= insidePoints.length) return;
  const scale = 18;
  const cx = canvas.width / 2;
  const cy = canvas.height / 2;
  ctx.font = `${fontSize}px serif`;
  ctx.fillStyle = `hsl(${Math.random() * 20 + 340}, 100%, 60%)`;
  ctx.fillText('I love you', cx + insidePoints[j].x * scale, cy + insidePoints[j].y * scale);
  j++;
  setTimeout(drawInside, 30);
}

// 1. Находим кнопку и холст в памяти компьютера
const knopka = document.getElementById('startBtn');
const tekst = document.getElementById('intro');
const holst = document.getElementById('heart');

// 2. Пишем инструкцию: "Что делать, когда нажмут на кнопку"
knopka.addEventListener('click', function() {
    tekst.style.display = 'none';   // Прячем старый текст
    holst.style.display = 'block';  // Показываем холст (сердце)
    draw();                         // ЗАПУСКАЕМ рисование!
});