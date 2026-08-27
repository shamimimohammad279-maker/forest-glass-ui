const scene = document.getElementById("scene");
const themeToggle = document.getElementById("themeToggle");

const savedTheme = localStorage.getItem("forest-theme");
if (savedTheme === "night") {
  document.body.classList.add("night");
}

// تغییر حالت روز/شب با کلیک روی خورشید
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("night");

  const mode = document.body.classList.contains("night") ? "night" : "day";
  localStorage.setItem("forest-theme", mode);
});

// پارالاکس نرم برای لایه جنگل
let targetX = 0;
let targetY = 0;
let currentX = 0;
let currentY = 0;

function updateParallax() {
  currentX += (targetX - currentX) * 0.06;
  currentY += (targetY - currentY) * 0.06;

  document.documentElement.style.setProperty("--parallax-x", `${currentX}px`);
  document.documentElement.style.setProperty("--parallax-y", `${currentY}px`);

  const forest = document.querySelector(".forest-layer");
  if (forest) {
    forest.style.transform =
      `scale(1.08) translate3d(${currentX}px, ${currentY}px, 0)`;
  }

  requestAnimationFrame(updateParallax);
}

scene.addEventListener("pointermove", (event) => {
  const x = event.clientX / window.innerWidth - 0.5;
  const y = event.clientY / window.innerHeight - 0.5;

  targetX = x * -18;
  targetY = y * -12;
});

scene.addEventListener("pointerleave", () => {
  targetX = 0;
  targetY = 0;
});

updateParallax();

// روی موبایل با حرکت لمس، پارالاکس خیلی ملایم
scene.addEventListener("touchmove", (event) => {
  const touch = event.touches[0];
  if (!touch) return;

  const x = touch.clientX / window.innerWidth - 0.5;
  const y = touch.clientY / window.innerHeight - 0.5;

  targetX = x * -10;
  targetY = y * -7;
}, { passive: true });
