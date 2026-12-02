/* =========================================================
   Interactive Surprise Website — script.js
   👉 For each new client, only edit the CONFIG below.
   ========================================================= */
const CONFIG = {
  titleScript: "Happy",            // small script word on the start screen
  titleBig: "BIRTHDAY",            // big word: BIRTHDAY, ANNIVERSARY, GRADUATION…
  name: "Amaya",                   // person receiving the surprise
  from: "Kavin",                   // who it's from (letter signature)

  scrapWord: "forever",            // word on top of the scrapbook page
  firstLabel: "FIRST PICTURE",
  firstNote: "This is where our story started…",

  // Photos (put them in images/). Used across the site:
  // 0-2 = scrapbook, 3 = menu photo, 4 = reasons photo, all = memories carousel
  photos: [
    { src: "images/photo-1.jpg", caption: "The day we met" },
    { src: "images/photo-2.jpg", caption: "Our first trip" },
    { src: "images/photo-3.jpg", caption: "Silly faces" },
    { src: "images/photo-4.jpg", caption: "Sunset walks" },
    { src: "images/photo-5.jpg", caption: "My favourite person" }
  ],

  // Music: put an mp3 in the folder and write its name here
  song: "music/our-song.mp3",
  songTitle: "our song",

  giftWish: "Make a wish, Amaya! ✨",

  letter:
    "Happy birthday to the person who makes every day brighter, easier and so much more fun. Thank you for always being my safe place, my biggest supporter and my best friend. I hope this year gives you everything you've been wishing for. I love you more than words can say.",

  reasonsTitle: "WHY I LOVE YOU",
  reasons: [
    "Your smile",
    "The way you make me laugh",
    "Your kindness",
    "Your warm hugs",
    "The way you care about me",
    "Your silly side",
    "How you always listen",
    "Simply… because you're you"
  ],

  coupons: [
    { title: "Free hug", note: "valid forever" },
    { title: "Movie night", note: "you pick the film" },
    { title: "Breakfast in bed", note: "with pancakes" },
    { title: "Dinner date", note: "anywhere you want" }
  ]
};

/* =========================================================
   You don't need to change anything below this line
   ========================================================= */
const $ = (s) => document.querySelector(s);
const $$ = (s) => document.querySelectorAll(s);

/* ---------- fill text & art ---------- */
$$("[data-bind]").forEach((el) => (el.textContent = CONFIG[el.dataset.bind] ?? ""));
document.title = `${CONFIG.titleScript} ${CONFIG.titleBig.toLowerCase()}, ${CONFIG.name} ♡`;
$("#homeArt").innerHTML = ART.friends;
$("#homeBouquet").innerHTML = ART.bouquetBlue;
$("#plane").innerHTML = ART.plane;
$("#camera").innerHTML = ART.camera;
$("#giftBouquet").innerHTML = ART.bouquetRed;
$("#giftCake").innerHTML = ART.cake;
$("#giftBox").innerHTML = ART.giftbox;
$$("[data-photo]").forEach((img) => {
  const p = CONFIG.photos[+img.dataset.photo] || CONFIG.photos[0];
  img.src = p.src; img.alt = p.caption;
});

/* ---------- screen navigation ---------- */
const screens = [...$$(".screen")];
let current = "home";
function go(id) {
  if (id === current) return;
  screens.forEach((s) => s.classList.toggle("active", s.id === id));
  current = id;
  $("#winAddress").textContent = `www.a-surprise-for-you.love/${id === "home" ? "" : id}`;
  onEnter[id]?.();
}
document.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-go]");
  if (btn) go(btn.dataset.go);
});
$("#winClose").addEventListener("click", () => go("home"));

const onEnter = {
  first: () => burst(120, .5),
  gift: resetGift,
  letter: resetLetter,
  photos: () => showSlide(0),
  reasons: showReasons
};

/* ---------- camera flash ---------- */
$("#camera").addEventListener("click", () => {
  const f = $("#flash");
  f.classList.remove("go"); void f.offsetWidth; f.classList.add("go");
});

/* ---------- vinyl player ---------- */
const song = $("#song");
song.src = CONFIG.song;
let playing = false;
function setPlaying(on) {
  playing = on;
  $("#vinyl").classList.toggle("spin", on);
  $("#tonearm").classList.toggle("on", on);
  $("#nowPlaying").classList.toggle("show", on);
}
$("#vinyl").addEventListener("click", () => {
  if (playing) { song.pause(); setPlaying(false); return; }
  setPlaying(true);
  song.play().catch(() => {}); // still spins if no song file yet
});

/* ---------- gift ---------- */
function resetGift() {
  $("#giftBox").classList.remove("open");
  $("#giftBouquet").classList.remove("show");
  $("#giftCake").classList.remove("show", "out");
  $("#giftWish").classList.remove("show");
  $("#giftHint").textContent = "tap the gift box ♡";
}
$("#giftBox").addEventListener("click", () => {
  if ($("#giftBox").classList.contains("open")) return;
  $("#giftBox").classList.add("open");
  $("#giftBouquet").classList.add("show");
  $("#giftCake").classList.add("show");
  $("#giftHint").textContent = "now blow out the candle 🎂";
  burst(200, .45);
});
$("#giftCake").addEventListener("click", () => {
  const cake = $("#giftCake");
  if (!cake.classList.contains("show") || cake.classList.contains("out")) return;
  cake.classList.add("out");
  $("#giftWish").classList.add("show");
  $("#giftHint").textContent = "♡";
  burst(160, .6);
});

/* ---------- letter ---------- */
let typing;
function resetLetter() {
  clearTimeout(typing);
  $("#envWrap").classList.remove("open");
  $("#letter").classList.remove("reading");
  $("#paperText").textContent = "";
  $("#paperText").classList.remove("done");
  $("#letterBtn").textContent = "tap to open";
}
function openLetter() {
  const wrap = $("#envWrap");
  if (!wrap.classList.contains("open")) {
    wrap.classList.add("open");
    $("#letterBtn").textContent = "read it ♡";
    setTimeout(readLetter, 1500);
  } else if (!$("#letter").classList.contains("reading")) {
    readLetter();
  } else {
    go("menu");
  }
}
function readLetter() {
  if (current !== "letter" || $("#letter").classList.contains("reading")) return;
  $("#letter").classList.add("reading");
  $("#letterBtn").textContent = "back";
  const el = $("#paperText"), text = CONFIG.letter;
  let i = 0;
  (function step() {
    el.textContent = text.slice(0, ++i);
    if (i < text.length) typing = setTimeout(step, 24);
    else el.classList.add("done");
  })();
}
$("#envWrap").addEventListener("click", openLetter);
$("#letterBtn").addEventListener("click", openLetter);

/* ---------- photo carousel ---------- */
const car = $("#carousel");
car.innerHTML = CONFIG.photos.map((p, i) =>
  `<figure class="slide" data-i="${i}"><img src="${p.src}" alt="${p.caption}"></figure>`).join("");
const slides = [...$$(".slide")];
let idx = 0;
function showSlide(n) {
  const len = slides.length;
  idx = (n + len) % len;
  slides.forEach((s, i) => {
    let d = i - idx;
    if (d > len / 2) d -= len;
    if (d < -len / 2) d += len;
    const abs = Math.abs(d);
    s.style.transform = `translate(-50%,-50%) translateX(${d * 62}%) scale(${1 - abs * .18}) rotateY(${-d * 18}deg) rotate(${d * 3}deg)`;
    s.style.opacity = abs > 2 ? 0 : 1 - abs * .25;
    s.style.zIndex = 10 - abs;
    s.style.filter = abs ? "grayscale(.6) brightness(.85)" : "none";
  });
  $("#caption").textContent = CONFIG.photos[idx].caption;
}
$("#prevPhoto").addEventListener("click", () => showSlide(idx - 1));
$("#nextPhoto").addEventListener("click", () => showSlide(idx + 1));
slides.forEach((s) => s.addEventListener("click", () => showSlide(+s.dataset.i)));
let touchX = null;
car.addEventListener("touchstart", (e) => (touchX = e.touches[0].clientX), { passive: true });
car.addEventListener("touchend", (e) => {
  if (touchX === null) return;
  const dx = e.changedTouches[0].clientX - touchX;
  if (Math.abs(dx) > 40) showSlide(idx + (dx < 0 ? 1 : -1));
  touchX = null;
});
document.addEventListener("keydown", (e) => {
  if (current !== "photos") return;
  if (e.key === "ArrowRight") showSlide(idx + 1);
  if (e.key === "ArrowLeft") showSlide(idx - 1);
});

/* ---------- reasons ---------- */
$("#reasonList").innerHTML = CONFIG.reasons.map((r) => `<li>${r}</li>`).join("");
function showReasons() {
  const items = $$("#reasonList li");
  items.forEach((li) => li.classList.remove("in"));
  items.forEach((li, i) => setTimeout(() => li.classList.add("in"), 300 + i * 260));
}

/* ---------- coupons ---------- */
$("#couponGrid").innerHTML = CONFIG.coupons.map((c) => `
  <button class="coupon">
    <span class="coupon-inner">
      <span class="c-face c-front"><b>♥</b>LOVE COUPON</span>
      <span class="c-face c-back">${c.title}<small>${c.note}</small></span>
    </span>
  </button>`).join("");
$$(".coupon").forEach((c) => c.addEventListener("click", () => c.classList.toggle("flip")));

/* ---------- confetti ---------- */
const cv = $("#confetti"), ctx = cv.getContext("2d");
const colors = ["#2E4FAE", "#7FA3E8", "#CFE0F7", "#D63C55", "#F4A6B4", "#FFFFFF"];
let bits = [], raf = null;
function size() { cv.width = innerWidth * devicePixelRatio; cv.height = innerHeight * devicePixelRatio; }
addEventListener("resize", size); size();
function burst(n, yRatio = .5) {
  for (let i = 0; i < n; i++) bits.push({
    x: innerWidth / 2 + (Math.random() - .5) * 160, y: innerHeight * yRatio,
    vx: (Math.random() - .5) * 15, vy: -Math.random() * 14 - 5,
    s: Math.random() * 8 + 5, r: Math.random() * 360, vr: (Math.random() - .5) * 14,
    c: colors[(Math.random() * colors.length) | 0], heart: Math.random() < .25, t: 0
  });
  if (!raf) raf = requestAnimationFrame(draw);
}
function draw() {
  const d = devicePixelRatio;
  ctx.clearRect(0, 0, cv.width, cv.height);
  bits.forEach((b) => {
    b.vy += .32; b.vx *= .99; b.x += b.vx; b.y += b.vy; b.r += b.vr; b.t++;
    ctx.save(); ctx.translate(b.x * d, b.y * d); ctx.rotate(b.r * Math.PI / 180);
    ctx.globalAlpha = Math.max(0, 1 - b.t / 200); ctx.fillStyle = b.c;
    if (b.heart) { ctx.font = `${b.s * 2.2 * d}px sans-serif`; ctx.fillText("♥", 0, 0); }
    else ctx.fillRect(-b.s * d / 2, -b.s * d / 4, b.s * d, b.s * d / 2);
    ctx.restore();
  });
  bits = bits.filter((b) => b.t < 200 && b.y < innerHeight + 40);
  raf = bits.length ? requestAnimationFrame(draw) : (ctx.clearRect(0, 0, cv.width, cv.height), null);
}
