const hearts = document.querySelectorAll(".heart");
const buttons = document.getElementById("buttons");
const result = document.getElementById("result");
const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");

let clickedHearts = 0;

// ===== MINI GAME =====
hearts.forEach(heart => {
  heart.addEventListener("click", () => {
    heart.style.visibility = "hidden";
    clickedHearts++;

    if (clickedHearts === hearts.length) {
      buttons.classList.remove("hidden");
    }
  });
});

// ===== NO BUTTON KABUR =====
noBtn.addEventListener("mouseover", () => {
  const x = Math.random() * 200 - 100;
  const y = Math.random() * 200 - 100;
  noBtn.style.transform = `translate(${x}px, ${y}px)`;
});

// ===== CONFETTI =====
const canvas = document.getElementById("confetti");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let confettis = [];

function createConfetti() {
  confettis = [];
  for (let i = 0; i < 150; i++) {
    confettis.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height - canvas.height,
      r: Math.random() * 6 + 4,
      d: Math.random() * 10 + 5,
      color: `hsl(${Math.random() * 360}, 100%, 70%)`,
      tilt: Math.random() * 10 - 10
    });
  }
}

function drawConfetti() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  confettis.forEach(c => {
    ctx.beginPath();
    ctx.fillStyle = c.color;
    ctx.arc(c.x, c.y, c.r, 0, Math.PI * 2);
    ctx.fill();
  });
  updateConfetti();
}

function updateConfetti() {
  confettis.forEach(c => {
    c.y += Math.cos(c.d) + 3;
    c.x += Math.sin(c.d);
    if (c.y > canvas.height) {
      c.y = -10;
      c.x = Math.random() * canvas.width;
    }
  });
}

function startConfetti() {
  createConfetti();
  const interval = setInterval(drawConfetti, 20);
  setTimeout(() => {
    clearInterval(interval);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  }, 3000);
}

// ===== YES BUTTON =====
yesBtn.addEventListener("click", () => {
  result.textContent = "egiluy terACC oleh KAKAK STECU 😜";
  startConfetti();
});
