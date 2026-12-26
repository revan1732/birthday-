// ✏️ CHANGE THESE
const SENDER = "mj";

const $ = id => document.getElementById(id);
const steps = document.querySelectorAll(".step");
$("sender").textContent = SENDER;


function show(n) {
  steps.forEach((s, i) => s.classList.toggle("active", i === n));
  scrollTo(0, 0);
  if (n >= 4) confetti(100);
}

function drop(className, life, setup) {
  const el = document.createElement("div");
  el.className = className;
  el.style.left = Math.random() * 97 + "vw";
  setup(el);
  document.body.appendChild(el);
  setTimeout(() => el.remove(), life);
}

function confetti(amount) {
  const colors = ["#ff4d94", "#ffd166", "#7c4dff", "#00b8d4", "#fff"];
  for (let i = 0; i < amount; i++) {
    drop("bit", 4800, el => {
      el.style.background = colors[i % colors.length];
      el.style.animationDuration = 2 + Math.random() * 1.5 + "s";
      el.style.animationDelay = Math.random() + "s";
    });
  }
}

setInterval(() => drop("fly", 8000, el => {
  el.textContent = ["❤️", "💖", "💕", "🎈"][Math.floor(Math.random() * 4)];
  el.style.fontSize = 18 + Math.random() * 24 + "px";
  el.style.animationDuration = 5 + Math.random() * 3 + "s";
}), 500);

let score = 0;
$("catch").onclick = () => {
  if (score >= 5) return;
  $("score").textContent = ++score;
  if (score === 5) return setTimeout(() => show(2), 500);
  $("catch").style.left = Math.random() * ($("arena").clientWidth - 70) + "px";
  $("catch").style.top = Math.random() * ($("arena").clientHeight - 70) + "px";
};

$("gift").onclick = () => {
  $("gift").disabled = true;
  $("gift").classList.add("open");
  $("giftMsg").hidden = false;
  confetti(50);
  setTimeout(() => show(3), 2500);
};

$("blow").onclick = () => {
  $("blow").disabled = true;
  $("party").classList.add("blowing");
  setTimeout(() => { $("party").classList.add("out"); confetti(120); }, 600);
  setTimeout(() => show(4), 3000);
};

