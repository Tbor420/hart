const heart = document.getElementById("heart");
const toggle = document.getElementById("themeToggle");
const popup = document.getElementById("namePopup");

let rotX = 10;
let rotY = 0;

/* ---------- ANIMATION LOOP ---------- */
function animate() {
  rotY += 0.3;
  applyRotation();
  requestAnimationFrame(animate);
}
animate();

function applyRotation() {
  heart.style.transform =
    `rotateX(${rotX}deg) rotateY(${rotY}deg)`;
}

/* ---------- MOUSE CONTROL ---------- */
document.addEventListener("mousemove", (e) => {
  const x = (e.clientX / window.innerWidth - 0.5) * 30;
  const y = (e.clientY / window.innerHeight - 0.5) * -30;
  rotY = x;
  rotX = y;
});

/* ---------- GYRO CONTROL ---------- */
if (window.DeviceOrientationEvent) {
  window.addEventListener("deviceorientation", (e) => {
    rotX = Math.max(-25, Math.min(25, e.beta / 3));
    rotY = Math.max(-25, Math.min(25, e.gamma / 3));
  });
}

/* ---------- HEART CLICK POPUP ---------- */
heart.addEventListener("click", () => {
  popup.classList.add("show");
  
  // Auto-hide after 2.5 seconds
  setTimeout(() => {
    popup.classList.remove("show");
  }, 2500);
});

/* ---------- THEME TOGGLE ---------- */
toggle.addEventListener("click", () => {
  document.body.classList.toggle("light");
  document.body.classList.toggle("dark");
  toggle.textContent =
    document.body.classList.contains("dark") ? "🌙" : "☀️";
});