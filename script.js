const cat = document.getElementById("cat"),
  noBtn = document.getElementById("noBtn");
function setMood(m) {
  cat.removeAttribute("data-mood");
  m && cat.setAttribute("data-mood", m);
}
function nextStep(id) {
  document
    .querySelectorAll(".step")
    .forEach((s) => s.classList.remove("active"));
  document.getElementById("step" + id).classList.add("active");
  const svg = cat.querySelector(".cat-svg");
  svg.style.animation = "breathe 3s infinite";
  setMood("");
  if (id === 6) setMood("cute");
  if (id === 7) setMood("shocked");
  if (id === 8) {
    setMood("love");
    svg.style.animation = "dance .6s infinite alternate";
    sparkles();
    for (let i = 0; i < 10; i++) emoji(true);
  }
}
let noCount = 0,
  texts = ["لا؟", "انت متأكد؟", "يا عم لا", "عيب", "فكر بس", "ابعد البتاع ده"];
function dodge(e) {
  if (e.type === "touchstart") e.preventDefault();
  noBtn.style.position = "fixed";
  noBtn.style.left = Math.random() * 80 + "vw";
  noBtn.style.top = Math.random() * 80 + "vh";
  noBtn.innerText = texts[noCount % texts.length];
  noCount++;
  setMood("sad");
  setTimeout(() => setMood(""), 1500);
}
["mouseover", "touchstart", "click"].forEach((e) =>
  noBtn.addEventListener(e, dodge),
);
function acceptLove() {
  nextStep(8);
}
function emoji(i = false) {
  const e = ["❤️", "✨", "💖", "💘"],
    d = document.createElement("div");
  d.className = "floating-emoji";
  d.innerText = e[Math.floor(Math.random() * e.length)];
  d.style.left = Math.random() * 100 + "vw";
  d.style.fontSize = Math.random() * 20 + 20 + "px";
  let t = Math.random() * 5 + 5;
  d.style.animationDuration = t + "s";
  i && (d.style.animationDelay = -(Math.random() * t) + "s");
  document.body.appendChild(d);
  setTimeout(() => d.remove(), t * 1e3);
}
setInterval(() => emoji(), 800);
function sparkles() {
  const c = ["#ff4d6d", "#ffb3c1", "#fff", "#ffd700"];
  for (let i = 0; i < 50; i++)
    setTimeout(() => {
      let s = document.createElement("div");
      s.className = "sparkle";
      s.style.background = c[Math.floor(Math.random() * c.length)];
      s.style.left = Math.random() * 100 + "vw";
      s.style.animationDuration = Math.random() * 2 + 3 + "s";
      document.body.appendChild(s);
      setTimeout(() => s.remove(), 5e3);
    }, Math.random() * 300);
}
