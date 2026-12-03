
/* ==========================================
   WEDDING INFORMATION
========================================== */

const wedding = {
  bride: "Sanika",
  groom: "Pruthviraj",

  weddingDate: "2026-12-27",
  weddingTime: "6:48 PM",

  haldiDate: "Sunday, 27 December 2026",
  haldiTime: "2:00 PM – 3:30 PM",

  venue: "वराचे घरी (घुमट मळा)",
  address: "Kapil, Taluka Karad, District Satara, Maharashtra, India",

  mapSearch: "Ghumat Mala, Kapil, Karad, Satara, Maharashtra, India"
};

/* ==========================================
   SCENE MANAGEMENT
========================================== */

const scenes = Array.from(document.querySelectorAll(".scene"));

let currentScene = 0;
let started = false;
let changingScene = false;

const envelope = document.querySelector("#envelope");
const progress = document.querySelector("#progress");
const hint = document.querySelector("#navigationHint");

/* ==========================================
   PROGRESS BAR
========================================== */

scenes.forEach((scene, index) => {
  const segment = document.createElement("div");

  segment.className = "progress-segment";
  segment.dataset.index = index;

  progress.appendChild(segment);
});

function updateProgress() {
  document.querySelectorAll(".progress-segment").forEach((segment, index) => {
    segment.classList.toggle("active", index <= currentScene);
  });
}

/* ==========================================
   SCENE DISPLAY
========================================== */

function showScene(index) {
  if (index < 0 || index >= scenes.length) return;

  scenes.forEach((scene, i) => {
    scene.classList.toggle("active", i === index);
  });

  currentScene = index;

  updateProgress();
  updateHint();
}

function updateHint() {
  if (!started) {
    hint.textContent = "TOUCH THE ENVELOPE";
  } else if (currentScene === scenes.length - 1) {
    hint.textContent = "TAP LEFT TO GO BACK";
  } else {
    hint.textContent = "TAP RIGHT TO CONTINUE • LEFT TO GO BACK";
  }
}

/* ==========================================
   NEXT & PREVIOUS
========================================== */

function goNext() {
  if (!started || changingScene) return;

  if (currentScene < scenes.length - 1) {
    changingScene = true;

    showScene(currentScene + 1);

    setTimeout(() => {
      changingScene = false;
    }, 650);
  }
}

function goBack() {
  if (!started || changingScene) return;

  if (currentScene > 1) {
    changingScene = true;

    showScene(currentScene - 1);

    setTimeout(() => {
      changingScene = false;
    }, 650);
  }
}

/* ==========================================
   TOUCH NAVIGATION ZONES
========================================== */

const leftZone = document.createElement("div");
const rightZone = document.createElement("div");

leftZone.className = "touch-zone left-zone";
rightZone.className = "touch-zone right-zone";

document.body.appendChild(leftZone);
document.body.appendChild(rightZone);

leftZone.addEventListener("click", goBack);
rightZone.addEventListener("click", goNext);

/* ==========================================
   ENVELOPE
========================================== */

envelope.addEventListener("click", () => {
  if (started) return;

  started = true;

  envelope.querySelector(".envelope").classList.add("open");

  if (musicEnabled) {
    music.play().catch(() => {});
  }

  setTimeout(() => {
    showScene(1);
  }, 1400);
});

/* ==========================================
   SWIPE
========================================== */

let touchStartX = 0;
let touchStartY = 0;

document.addEventListener("touchstart", (event) => {
  touchStartX = event.changedTouches[0].clientX;
  touchStartY = event.changedTouches[0].clientY;
}, { passive: true });

document.addEventListener("touchend", (event) => {
  if (!started) return;

  const touchEndX = event.changedTouches[0].clientX;
  const touchEndY = event.changedTouches[0].clientY;

  const deltaX = touchEndX - touchStartX;
  const deltaY = touchEndY - touchStartY;

  if (Math.abs(deltaX) < 70) return;

  if (Math.abs(deltaX) < Math.abs(deltaY)) return;

  if (deltaX < 0) {
    goNext();
  } else {
    goBack();
  }
}, { passive: true });

/* ==========================================
   KEYBOARD
========================================== */

document.addEventListener("keydown", (event) => {
  if (!started) return;

  if (event.key === "ArrowRight") goNext();
  if (event.key === "ArrowLeft") goBack();
});

/* ==========================================
   MUSIC
========================================== */
const music = document.getElementById("bgMusic");
const musicBtn = document.getElementById("musicBtn");

let musicEnabled = false;

// Start music when the visitor opens the invitation
async function startMusic() {
  try {
    await music.play();
    musicEnabled = true;
    musicBtn.textContent = "♫ Music ON";
  } catch (error) {
    musicEnabled = false;
    musicBtn.textContent = "♫ Music";
    console.log("Browser requires user interaction to play music.");
  }
}

// Music ON/OFF button
musicBtn.addEventListener("click", async () => {
  if (!musicEnabled) {
    await startMusic();
  } else {
    music.pause();
    musicEnabled = false;
    musicBtn.textContent = "♫ Music OFF";
  }
});
/* ==========================================
   NAMES
========================================== */

document.getElementById("introBrideName").textContent = wedding.bride;
document.getElementById("introGroomName").textContent = wedding.groom;

document.getElementById("finalNames").textContent =
  wedding.bride + " & " + wedding.groom;

/* ==========================================
   WEDDING DATE
========================================== */

const weddingDateObj = new Date(
  wedding.weddingDate + "T00:00:00"
);

document.getElementById("weddingDateDisplay").textContent =
  weddingDateObj.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "long",
    year: "numeric"
  });

document.getElementById("weddingDayDisplay").textContent =
  weddingDateObj.toLocaleDateString("en-IN", {
    weekday: "long"
  });

document.getElementById("weddingTimeDisplay").textContent =
  "Wedding Muhurta: " + wedding.weddingTime;

/* ==========================================
   HALDI
========================================== */

document.getElementById("haldiDate").textContent =
  wedding.haldiDate;

document.getElementById("haldiTime").textContent =
  wedding.haldiTime;

/* ==========================================
   WEDDING EVENT
========================================== */

document.getElementById("eventWeddingDate").textContent =
  wedding.weddingDate === "2026-12-27"
    ? "Sunday, 27 December 2026"
    : wedding.weddingDate;

document.getElementById("eventWeddingTime").textContent =
  "Muhurta: " + wedding.weddingTime;

/* ==========================================
   VENUE
========================================== */

document.getElementById("venueName").textContent =
  wedding.venue;

document.getElementById("venueAddress").textContent =
  wedding.address;

const mapQuery = encodeURIComponent(wedding.mapSearch);

document.getElementById("mapFrame").src =
  "https://maps.google.com/maps?q=" +
  mapQuery +
  "&z=15&output=embed";

document.getElementById("mapLink").href =
  "https://www.google.com/maps/search/?api=1&query=" +
  mapQuery;

/* ==========================================
   COUNTDOWN
========================================== */

function updateCountdown() {
  const countdownElement = document.getElementById("countdown");

  const target = new Date(wedding.weddingDate + "T00:00:00");

  const now = new Date();

  const difference = target - now;

  if (difference <= 0) {
    countdownElement.textContent =
      "The celebration has arrived! ♥";
    return;
  }

  const days = Math.floor(
    difference / (1000 * 60 * 60 * 24)
  );

  const hours = Math.floor(
    (difference / (1000 * 60 * 60)) % 24
  );

  const minutes = Math.floor(
    (difference / (1000 * 60)) % 60
  );

  const seconds = Math.floor(
    (difference / 1000) % 60
  );

  countdownElement.textContent =
    days + " Days • " +
    hours + " Hours • " +
    minutes + " Minutes • " +
    seconds + " Seconds";
}

updateCountdown();

setInterval(updateCountdown, 1000);

/* ==========================================
   PETALS
========================================== */

const petalsContainer = document.getElementById("petals");

function createPetal() {
  const petal = document.createElement("div");

  petal.className = "petal";

  const flowers = ["❀", "✿", "❁", "✦"];

  petal.textContent =
    flowers[Math.floor(Math.random() * flowers.length)];

  petal.style.left = Math.random() * 100 + "vw";

  petal.style.fontSize =
    12 + Math.random() * 20 + "px";

  petal.style.animationDuration =
    5 + Math.random() * 8 + "s";

  petalsContainer.appendChild(petal);

  setTimeout(() => {
    petal.remove();
  }, 13000);
}

setInterval(createPetal, 700);

/* ==========================================
   INITIAL
========================================== */

showScene(0);
updateProgress();
updateHint();
