const msg = "👀Your smile puts an end to all bad days. 😻Happy birthday, handsome!!🫂📷🧚🏻‍♂";
let i = 0;

function typeMessage() {
  if (i < msg.length) {
    document.getElementById("typed-msg").innerHTML += msg.charAt(i);
    i++;
    setTimeout(typeMessage, 100);
  }
}

window.onload = typeMessage;

function showSurprise() {
  document.getElementById("surprise").classList.remove("hidden");
}



const canvas = document.getElementById("fireworksCanvas");
const ctx = canvas.getContext("2d");
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let fireworks = [];

class Firework {
  constructor(x, y, colors) {
    this.x = x;
    this.y = y;
    this.particles = [];
    this.createParticles(colors);
  }
  createParticles(colors) {
    for (let i = 0; i < 50; i++) {
      const angle = (Math.PI * 2 * i) / 50;
      const speed = Math.random() * 5 + 2;
      this.particles.push({
        x: this.x,
        y: this.y,
        dx: Math.cos(angle) * speed,
        dy: Math.sin(angle) * speed,
        life: 100,
        color: colors[Math.floor(Math.random() * colors.length)],
      });
    }
  }
  update() {
    this.particles.forEach((p) => {
      p.x += p.dx;
      p.y += p.dy;
      p.dy += 0.05;
      p.life--;
    });
    this.particles = this.particles.filter((p) => p.life > 0);
  }
  draw(ctx) {
    this.particles.forEach((p) => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, 2, 0, Math.PI * 2);
      ctx.fillStyle = p.color;
      ctx.fill();
    });
  }
}

function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  fireworks.forEach((f, i) => {
    f.update();
    f.draw(ctx);
    if (f.particles.length === 0) fireworks.splice(i, 1);
  });
  requestAnimationFrame(animate);
}
animate();

document.getElementById("surpriseBtn").addEventListener("click", () => {
  const msg = document.getElementById("birthdayMsg");
  msg.style.opacity = 1;
  msg.classList.remove("hidden");

  let interval = setInterval(() => {
    const x = Math.random() * canvas.width;
    const y = Math.random() * (canvas.height * 0.5);
    const colors = ["#ff4b5c", "#ffb400", "#2ec4b6", "#e71d36", "#8338ec"];
    fireworks.push(new Firework(x, y, colors));
  }, 500);

  setTimeout(() => clearInterval(interval), 8000);
});



window.addEventListener("load", function () {
  const audio = document.getElementById("bgAudio");
  audio.muted = false;
  audio.loop = true;
  audio.play().catch(function (error) {
    console.log("Autoplay blocked. User interaction required.");
  });
});
  