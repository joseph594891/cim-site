const canvas = document.querySelector("#arrayCanvas");
const ctx = canvas.getContext("2d");
const slider = document.querySelector("#intensity");
const intensityValue = document.querySelector("#intensityValue");
const throughput = document.querySelector("#throughput");

let tick = 0;

function drawArray() {
  const intensity = Number(slider.value) / 100;
  intensityValue.textContent = `${Math.round(intensity * 100)}%`;
  throughput.textContent = `${(7.4 + intensity * 8.5).toFixed(1)} TOPS/W`;

  const width = canvas.width;
  const height = canvas.height;
  ctx.clearRect(0, 0, width, height);
  ctx.fillStyle = "#0d1716";
  ctx.fillRect(0, 0, width, height);

  const cols = 12;
  const rows = 8;
  const cell = 38;
  const gap = 12;
  const startX = 76;
  const startY = 76;

  ctx.strokeStyle = "rgba(245,247,244,0.10)";
  ctx.lineWidth = 1;

  for (let c = 0; c < cols; c += 1) {
    const x = startX + c * (cell + gap) + cell / 2;
    ctx.beginPath();
    ctx.moveTo(x, startY - 34);
    ctx.lineTo(x, startY + rows * (cell + gap) - gap + 34);
    ctx.stroke();
  }

  for (let r = 0; r < rows; r += 1) {
    const y = startY + r * (cell + gap) + cell / 2;
    ctx.beginPath();
    ctx.moveTo(startX - 36, y);
    ctx.lineTo(startX + cols * (cell + gap) - gap + 82, y);
    ctx.stroke();
  }

  for (let r = 0; r < rows; r += 1) {
    for (let c = 0; c < cols; c += 1) {
      const x = startX + c * (cell + gap);
      const y = startY + r * (cell + gap);
      const wave = Math.sin(tick * 0.035 + r * 0.7 + c * 0.42);
      const active = Math.max(0, wave * intensity);
      const cool = 22 + active * 95;
      const warm = 90 + active * 120;
      ctx.fillStyle = `rgba(${Math.round(warm)}, ${Math.round(cool + 90)}, ${Math.round(cool + 120)}, ${0.20 + active * 0.68})`;
      ctx.strokeStyle = active > 0.38 ? "rgba(122,216,139,0.85)" : "rgba(245,247,244,0.12)";
      ctx.lineWidth = active > 0.38 ? 2 : 1;
      ctx.beginPath();
      ctx.roundRect(x, y, cell, cell, 7);
      ctx.fill();
      ctx.stroke();
    }
  }

  for (let i = 0; i < 7; i += 1) {
    const progress = (tick * (0.006 + i * 0.001) + i * 0.14) % 1;
    const y = startY + (i + 0.6) * (cell + gap);
    const x = startX - 38 + progress * 602;
    const gradient = ctx.createLinearGradient(x - 58, y, x + 58, y);
    gradient.addColorStop(0, "rgba(71,215,208,0)");
    gradient.addColorStop(0.5, "rgba(71,215,208,0.9)");
    gradient.addColorStop(1, "rgba(122,216,139,0)");
    ctx.strokeStyle = gradient;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(x - 58, y);
    ctx.lineTo(x + 58, y);
    ctx.stroke();
  }

  ctx.fillStyle = "rgba(243,185,92,0.95)";
  ctx.font = "700 18px Inter, Arial";
  ctx.fillText("MAC accumulation", 92, 42);
  ctx.fillStyle = "rgba(184,197,191,0.88)";
  ctx.font = "14px Inter, Arial";
  ctx.fillText("parallel compute near memory cells", 92, 64);

  ctx.strokeStyle = "rgba(243,185,92,0.58)";
  ctx.lineWidth = 2;
  ctx.strokeRect(600, 92, 54, 332);
  ctx.fillStyle = "rgba(243,185,92,0.18)";
  ctx.fillRect(600, 92, 54, 332);
  ctx.fillStyle = "#f3b95c";
  ctx.font = "700 13px Inter, Arial";
  ctx.fillText("ADC", 614, 258);

  tick += 1;
  requestAnimationFrame(drawArray);
}

if ("roundRect" in CanvasRenderingContext2D.prototype) {
  drawArray();
} else {
  ctx.fillStyle = "#111a18";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
}
