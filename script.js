
/* =========================================
   WEDDING INVITATION SETTINGS
========================================= */

const wedding = {
  bride: "Bride's Name",
  groom: "Groom's Name",

  weddingDate: "2027-02-14",
  weddingTime: "4:00 PM",

  haldiDate: "13 February 2027",
  haldiTime: "10:00 AM",

  receptionDate: "14 February 2027",
  receptionTime: "7:00 PM",

  venue: "Your Wedding Venue",
  address: "Your Venue Address, Maharashtra, India",

  mapSearch: "Your Wedding Venue, Maharashtra, India"
};

/* =========================================
   SCENE CONTROL
========================================= */

const scenes = [...document.querySelectorAll(".scene")];

let currentScene = 0;
let started = false;
let changingScene = false;

const envelope = document.getElementById("envelope");
const progress = document.getElementById("progress");
const hint = document.getElementById("navigationHint");

/* =========================================
   CREATE PROGRESS INDICATOR
========================================= */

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

/* =========================================
   DISPLAY SCENE
========================================= */

function showScene(index) {
  if (index < 0 || index >= scenes.length) return;

  scenes.forEach((scene, i) => {
    scene.classList.toggle("active", i === index);
  });

  currentScene = index;

  scenes[index].scrollTop = 0;

  updateProgress();
  updateHint();
}

function updateHint() {
  if (currentScene === 0) {
    hint.textContent = "TOUCH THE ENVELOPE";
  } else if (currentScene === scenes.length - 1) {
    hint.textContent = "TAP LEFT TO GO BACK";
  } else {
    hint.textContent = "TAP RIGHT TO CONTINUE • LEFT TO GO BACK";
  }
}

/* =========================================
   MANUAL NAVIGATION
   RIGHT = NEXT
   LEFT = PREVIOUS
========================================= */

function goNext() {
  if (!started || changingScene) return;

  if (currentScene < scenes.length - 1) {
    changingScene = true;

    showScene(currentScene + 1);

    setTimeout(() => {
      changingScene = false;
    }, 700);
  }
}

function goBack() {
  if (!started || changingScene) return;

  if (currentScene > 1) {
    changingScene = true;

    showScene(currentScene - 1);

    setTimeout(() => {
      changingScene = false;
    }, 700);
  }
}

/* =========================================
   TOUCH ZONES
========================================= */

const leftZone = document.createElement("div");
const rightZone = document.createElement("div");

leftZone.className = "touch-zone left-zone";
rightZone.className = "touch-zone right-zone";

document.body.appendChild(leftZone);
document.body.appendChild(rightZone);

leftZone.addEventListener("click", goBack);
rightZone.addEventListener("click", goNext);

/* =========================================
   OPEN ENVELOPE
========================================= */

envelope.addEventListener("click", () => {
  if (started) return;

  started = true;

  envelope.querySelector(".envelope").classList.add("open");

  // Start music only if the user has enabled it
  if (musicEnabled) {
    music.play().catch(() => {});
  }

  setTimeout(() => {
    showScene(1);
  }, 1400);
});

/* =========================================
   SWIPE NAVIGATION
========================================= */

let touchStartX = 0;
let touchStartY = 0;

document.addEventListener("touchstart", (event) => {
  if (!started) return;

  touchStartX = event.changedTouches[0].clientX;
  touchStartY = event.changedTouches[0].clientY;
}, { passive: true });

document.addEventListener("touchend", (event) => {
  if (!started) return;

  const touchEndX = event.changedTouches[0].clientX;
  const touchEndY = event.changedTouches[0].clientY;

  const deltaX = touchEndX - touchStartX;
  const deltaY = touchEndY - touchStartY;

  // Ignore primarily vertical swipes
  if (Math.abs(deltaX) < 70 || Math.abs(deltaX) < Math.abs(deltaY)) {
    return;
  }

  // Swipe left = forward
  if (deltaX < 0) {
    goNext();
  }

  // Swipe right = backward
  if (deltaX > 0) {
    goBack();
  }
}, { passive: true });

/* =========================================
   DESKTOP KEYBOARD SUPPORT
========================================= */

document.addEventListener("keydown", (event) => {
  if (!started) return;

  if (event.key === "ArrowRight") {
    goNext();
  }

  if (event.key === "ArrowLeft") {
    goBack();
  }
});

/* =========================================
   MUSIC
========================================= */

const music = document.getElementById("bgMusic");
const musicBtn = document.getElementById("musicBtn");

let musicEnabled = false;

musicBtn.addEventListener("click", async () => {
  musicEnabled = !musicEnabled;

  if (musicEnabled) {
    try {
      await music.play();
      musicBtn.textContent = "♫ Music ON";
    } catch (error) {
      musicEnabled = false;
      musicBtn.textContent = "♫ Music";
      alert("Please add your music file as assets/music.mp3");
    }
  } else {
    music.pause();
    musicBtn.textContent = "♫ Music OFF";
  }
});

/* =========================================
   BRIDE & GROOM
========================================= */

document.getElementById("introBrideName").textContent = wedding.bride;
document.getElementById("introGroomName").textContent = wedding.groom;

document.getElementById("finalNames").textContent =
  wedding.bride + " & " + wedding.groom;

/* =========================================
   DATE
========================================= */

const weddingDateObj = new Date(
  wedding.weddingDate + "T00:00:00"
);

const dateDisplay = weddingDateObj.toLocaleDateString("en-IN", {
  day: "2-digit",
  month: "long",
  year: "numeric"
});

const dayDisplay = weddingDateObj.toLocaleDateString("en-IN", {
  weekday: "long"
});

document.getElementById("weddingDateDisplay").textContent = dateDisplay;

document.getElementById("weddingDayDisplay").textContent = dayDisplay;

document.getElementById("weddingTimeDisplay").textContent =
  "At " + wedding.weddingTime;

/* =========================================
   EVENTS
========================================= */

document.getElementById("haldiDate").textContent = wedding.haldiDate;
document.getElementById("haldiTime").textContent = wedding.haldiTime;

document.getElementById("eventWeddingDate").textContent = dateDisplay;

document.getElementById("eventWeddingTime").textContent =
  wedding.weddingTime;

document.getElementById("receptionDate").textContent =
  wedding.receptionDate;

document.getElementById("receptionTime").textContent =
  wedding.receptionTime;

/* =========================================
   VENUE
========================================= */

document.getElementById("venueName").textContent = wedding.venue;

document.getElementById("venueAddress").textContent = wedding.address;

const mapQuery = encodeURIComponent(wedding.mapSearch);

document.getElementById("mapFrame").src =
  "https://maps.google.com/maps?q=" +
  mapQuery +
  "&z=15&output=embed";

document.getElementById("mapLink").href =
  "https://www.google.com/maps/search/?api=1&query=" +
  mapQuery;

/* =========================================
   COUNTDOWN
========================================= */

function updateCountdown() {
  const countdownElement = document.getElementById("countdown");

  const target = new Date(wedding.weddingDate + "T00:00:00");
  const now = new Date();

  const difference = target - now;

  if (difference <= 0) {
    countdownElement.textContent = "The celebration has arrived! ♥";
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

/* =========================================
   FALLING PETALS
========================================= */

const petalsContainer = document.getElementById("petals");

function createPetal() {
  const petal = document.createElement("div");

  petal.classList.add("petal");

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

/* =========================================
   INITIALIZATION
========================================= */

showScene(0);
updateProgress();
updateHint();
