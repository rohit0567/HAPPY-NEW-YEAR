const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

window.addEventListener("resize", () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
});

let fireworks = [];
let particles = [];

// Firework rocket
class Firework {
  constructor() {
    this.x = Math.random() * canvas.width;
    this.y = canvas.height;
    this.targetY = Math.random() * canvas.height * 0.4;
    this.speed = 6;
    this.color = `hsl(${Math.random() * 360},100%,50%)`;
  }

  update() {
    this.y -= this.speed;
    if (this.y <= this.targetY) {
      explode(this.x, this.y, this.color);
      return true;
    }
    return false;
  }

  draw() {
    ctx.beginPath();
    ctx.arc(this.x, this.y, 2, 0, Math.PI * 2);
    ctx.fillStyle = this.color;
    ctx.fill();
  }
}

// Explosion particles
class Particle {
  constructor(x, y, color) {
    this.x = x;
    this.y = y;
    this.radius = 2;
    this.color = color;
    this.speedX = (Math.random() - 0.5) * 8;
    this.speedY = (Math.random() - 0.5) * 8;
    this.life = 60;
  }

  update() {
    this.x += this.speedX;
    this.y += this.speedY;
    this.life--;
  }

  draw() {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
    ctx.fillStyle = this.color;
    ctx.fill();
  }
}

function explode(x, y, color) {
  for (let i = 0; i < 50; i++) {
    particles.push(new Particle(x, y, color));
  }
}

// Animation loop
function animate() {
  ctx.fillStyle = "rgba(0,0,0,0.2)";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  fireworks = fireworks.filter(fw => {
    fw.draw();
    return !fw.update();
  });

  particles = particles.filter(p => {
    p.draw();
    p.update();
    return p.life > 0;
  });

  requestAnimationFrame(animate);
}

// 🎆 Start fireworks when Happy New Year appears
setTimeout(() => {
  setInterval(() => {
    fireworks.push(new Firework());
  }, 500);
}, 7000); // same time as "vem_feliz" animation

animate();
