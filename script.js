// পেজ পরিবর্তন করার ফাংশন
function goToPage(pageId) {
  document.querySelectorAll('.page').forEach(page => page.classList.remove('active'));
  document.querySelectorAll('.nav-btn').forEach(btn => btn.classList.remove('active'));

  const targetPage = document.getElementById(pageId);
  const targetBtn = document.querySelector(`.nav-btn[data-target="${pageId}"]`);

  if (targetPage) targetPage.classList.add('active');
  if (targetBtn) targetBtn.classList.add('active');

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

document.querySelectorAll('.nav-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    goToPage(btn.dataset.target);
  });
});

// ৮ জুলাই ২০২৪ থেকে লাইভ কাউন্টার (দিন, ঘণ্টা, সেকেন্ড)
function updateLoveCounter() {
  const startDate = new Date('2024-07-08T00:00:00');
  const now = new Date();
  const diff = Math.max(0, now - startDate);

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const secs = Math.floor((diff / 1000) % 60);

  document.getElementById('daysCount').textContent = days;
  document.getElementById('hoursCount').textContent = String(hours).padStart(2, '0');
  document.getElementById('secsCount').textContent = String(secs).padStart(2, '0');
}
updateLoveCounter();
setInterval(updateLoveCounter, 1000);

// সারপ্রাইজ বাটন ও কনফেটি হার্টস
const surpriseBtn = document.getElementById('surpriseBtn');
const surpriseMsg = document.getElementById('surpriseMsg');

surpriseBtn.addEventListener('click', () => {
  surpriseMsg.classList.remove('hidden');
  burstHearts(30);
});

// ব্যাকগ্রাউন্ডে ভাসমান হার্ট ও আলোর কণা (Canvas)
const canvas = document.getElementById('floatingCanvas');
const ctx = canvas.getContext('2d');
let particles = [];

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

function createParticle(x, y, burst = false) {
  return {
    x: x ?? Math.random() * canvas.width,
    y: y ?? canvas.height + 20,
    size: Math.random() * 8 + 6,
    speedY: burst ? -(Math.random() * 4 + 2) : -(Math.random() * 0.9 + 0.4),
    speedX: burst ? (Math.random() - 0.5) * 6 : (Math.random() - 0.5) * 0.6,
    opacity: Math.random() * 0.5 + 0.25,
    color: Math.random() > 0.45 ? '#c96f7b' : '#d4a66a'
  };
}

for (let i = 0; i < 22; i++) {
  const p = createParticle();
  p.y = Math.random() * canvas.height;
  particles.push(p);
}

function burstHearts(count) {
  const cx = window.innerWidth / 2;
  const cy = window.innerHeight / 2;
  for (let i = 0; i < count; i++) {
    particles.push(createParticle(cx, cy, true));
  }
}

function drawHeart(x, y, size, color, opacity) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(size / 16, size / 16);
  ctx.globalAlpha = opacity;
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(0, 4);
  ctx.bezierCurveTo(0, -4, -12, -4, -12, 4);
  ctx.bezierCurveTo(-12, 12, 0, 18, 0, 22);
  ctx.bezierCurveTo(0, 18, 12, 12, 12, 4);
  ctx.bezierCurveTo(12, -4, 0, -4, 0, 4);
  ctx.fill();
  ctx.restore();
}

function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  for (let i = particles.length - 1; i >= 0; i--) {
    const p = particles[i];
    p.x += p.speedX;
    p.y += p.speedY;

    drawHeart(p.x, p.y, p.size, p.color, p.opacity);

    if (p.y < -30) {
      if (particles.length > 26) {
        particles.splice(i, 1);
      } else {
        particles[i] = createParticle();
      }
    }
  }
  requestAnimationFrame(animate);
}
animate();
