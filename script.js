
// ==========================================
// WEDDING INVITATION - CUSTOMIZATION SETTINGS
// CHANGE THE DETAILS BELOW
// ==========================================

const wedding = {
  bride: "Bride's Name",
  groom: "Groom's Name",

  weddingDate: "2027-02-14", // YYYY-MM-DD
  weddingTime: "4:00 PM",

  haldiDate: "13 February 2027",
  haldiTime: "10:00 AM",

  receptionDate: "14 February 2027",
  receptionTime: "7:00 PM",

  venue: "Your Wedding Venue",
  address: "Your Venue Address, Maharashtra, India",

  // Enter the venue name or complete address
  mapSearch: "Your Wedding Venue, Maharashtra, India"
};

// ==========================================
// SCENE MANAGEMENT
// ==========================================

const scenes = Array.from(document.querySelectorAll(".scene"));
let currentScene = 0;
let started = false;

const envelope = document.getElementById("envelope");

function showScene(index) {
  scenes.forEach((scene, i) => {
    scene.classList.toggle("active", i === index);
  });

  currentScene = index;

  // Reset scroll when a new scene appears
  const active = scenes[index];
  active.scrollTop = 0;
}

function nextScene() {
  if (currentScene < scenes.length - 1) {
    showScene(currentScene + 1);

    // Automatically continue to the next scene
    const durations = [
      5000, // Ganesh scene
      6000, // Invitation
      6500, // Names
      8000, // Photos
      8000, // Date
      10000, // Events
      10000 // Venue
    ];

    const delay = durations[currentScene - 1] || 7000;

    setTimeout(() => {
      if (started && currentScene < scenes.length - 1) {
        nextScene();
      }
    }, delay);
  }
}

// ==========================================
// OPEN ENVELOPE
// ==========================================

envelope.addEventListener("click", async () => {
  if (started) return;

  started = true;
  envelope.querySelector(".envelope").classList.add("open");

  // Attempt music after user interaction
  const music = document.getElementById("bgMusic");

  if (musicEnabled) {
    music.play().catch(() => {
      console.log("Music could not start.");
    });
  }

  setTimeout(() => {
    showScene(1);

    setTimeout(() => {
      if (started && currentScene === 1) {
        nextScene();
      }
    }, 5500);
  }, 1400);
});

// ==========================================
// MUSIC CONTROL
// ==========================================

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
      alert("Add your music file inside the assets folder as music.mp3");
    }
  } else {
    music.pause();
    musicBtn.textContent = "♫ Music OFF";
  }
});

// ==========================================
// CUSTOMIZE NAMES
// ==========================================

document.getElementById("brideName").textContent = wedding.bride;
document.getElementById("groomName").textContent = wedding.groom;
document.getElementById("finalNames").textContent =
  wedding.bride + " & " + wedding.groom;

// ==========================================
// WEDDING DATE
// ==========================================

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

// ==========================================
// EVENT DETAILS
// ==========================================

document.getElementById("haldiDate").textContent = wedding.haldiDate;
document.getElementById("haldiTime").textContent = wedding.haldiTime;

document.getElementById("eventWeddingDate").textContent = dateDisplay;
document.getElementById("eventWeddingTime").textContent = wedding.weddingTime;

document.getElementById("receptionDate").textContent = wedding.receptionDate;
document.getElementById("receptionTime").textContent = wedding.receptionTime;

// ==========================================
// VENUE
// ==========================================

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

// ==========================================
// COUNTDOWN
// ==========================================

function updateCountdown() {
  const countdownElement = document.getElementById("countdown");

  const target = new Date(wedding.weddingDate + "T00:00:00");
  const now = new Date();

  const difference = target - now;

  if (difference <= 0) {
    countdownElement.textContent = "The celebration has arrived! ♥";
    return;
  }

  const days = Math.floor(difference / (1000 * 60 * 60 * 24));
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

// ==========================================
// FALLING FLOWER PETALS
// ==========================================

const petalsContainer = document.getElementById("petals");

function createPetal() {
  const petal = document.createElement("div");

  petal.classList.add("petal");

  const flowers = ["❀", "✿", "❁", "✦"];

  petal.textContent =
    flowers[Math.floor(Math.random() * flowers.length)];

  petal.style.left = Math.random() * 100 + "vw";
  petal.style.fontSize = 12 + Math.random() * 20 + "px";
  petal.style.animationDuration = 5 + Math.random() * 8 + "s";

  petalsContainer.appendChild(petal);

  setTimeout(() => {
    petal.remove();
  }, 13000);
}

setInterval(createPetal, 700);

// ==========================================
// END
// ==========================================
