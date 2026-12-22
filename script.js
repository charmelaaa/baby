const music = document.getElementById("ourSong");
const musicToggle = document.getElementById("musicToggle");
const musicLabel = document.getElementById("musicLabel");
const musicIcon = document.getElementById("musicIcon");

function setMusicLabel(isPlaying) {
  musicLabel.textContent = isPlaying ? "Pause our song" : "Play our song";
  musicIcon.textContent = isPlaying ? "♫" : "♪";
}

// Automatically play music when website opens
async function startMusic() {
  try {
    await music.play();
    setMusicLabel(true);
  } catch (error) {
    console.log("Autoplay blocked. Waiting for first interaction.");
  }
}

// Try autoplay when page loads
window.addEventListener("load", startMusic);

// Start music on the first click anywhere
document.addEventListener("click", function playOnFirstClick() {
  if (music.paused) {
    startMusic();
  }
}, { once: true });

document.getElementById("beginButton").addEventListener("click", () => {
  showScreen("envelopeScreen");
  // Browsers only allow audio after a user gesture. The music button remains available
  // in case the browser blocks playback because no MP3 has been added yet.
  music.play().then(() => setMusicLabel(true)).catch(() => setMusicLabel(false));
  burstHearts(16);
});

document.getElementById("envelopeButton").addEventListener("click", (event) => {
  const envelope = event.currentTarget;
  if (envelope.classList.contains("open")) return;
  envelope.classList.add("open");
  burstHearts(22);
  window.setTimeout(() => showScreen("letterScreen"), 1150);
});

document.getElementById("memoriesButton").addEventListener("click", () => {
  showScreen("memoriesScreen");
  burstHearts(18);
});

document.getElementById("secretButton").addEventListener("click", () => {
  showScreen("secretScreen");
  burstHearts(35);
});

document.getElementById("restartButton").addEventListener("click", () => {
  document.getElementById("envelopeButton").classList.remove("open");
  showScreen("letterScreen");
});

function showScreen(id) {
  document.querySelectorAll("main > section").forEach(section => {
    section.classList.add("hidden");
  });
  document.getElementById(id).classList.remove("hidden");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function burstHearts(count) {
  const layer = document.getElementById("floating-layer");
  const symbols = ["💙", "🤍", "✨", "🦋"];
  for (let i = 0; i < count; i++) {
    window.setTimeout(() => {
      const item = document.createElement("span");
      item.className = "floating-love";
      item.textContent = symbols[Math.floor(Math.random() * symbols.length)];
      item.style.left = `${Math.random() * 100}vw`;
      item.style.fontSize = `${16 + Math.random() * 20}px`;
      item.style.animationDuration = `${5 + Math.random() * 3}s`;
      layer.appendChild(item);
      window.setTimeout(() => item.remove(), 8500);
    }, i * 90);
  }
}

window.setInterval(() => {
  const layer = document.getElementById("floating-layer");
  const item = document.createElement("span");
  item.className = "floating-love";
  item.textContent = Math.random() > .45 ? "💙" : "✧";
  item.style.left = `${Math.random() * 100}vw`;
  item.style.fontSize = `${13 + Math.random() * 12}px`;
  item.style.animationDuration = "8s";
  layer.appendChild(item);
  window.setTimeout(() => item.remove(), 8500);
}, 1500);
