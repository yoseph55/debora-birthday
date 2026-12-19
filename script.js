
const photos = [
  "photo1.jpg",
  "photo2.jpg",
  "photo3.jpg",
  "photo4.jpg",
  "photo5.jpg",
  "photo6.jpg",
  "photo7.jpg"
];

let currentPhoto = 0;
let timer;
let playing = true;
let musicPlaying = false;

const image = document.getElementById("slideImage");
const indicators = document.getElementById("slideIndicators");
const caption = document.getElementById("photoCaption");
const musicButton = document.getElementById("musicButton");

const captions = [
  "Our beautiful birthday girl!",
  "Too fabulous to be ordinary!",
  "A smile that lights up every room!",
  "Warning: Excessive beauty detected!",
  "Forever young and fabulous!"
];

const audio = new Audio("audio/birthday.wav");
audio.loop = true;
audio.volume = 1;

// PHOTO SLIDESHOW

function showPhoto(index) {
  currentPhoto = (index + photos.length) % photos.length;

  image.classList.add("photo-changing");

  setTimeout(() => {
    image.src = "images/" + photos[currentPhoto];

    image.onload = () => {
      image.classList.remove("photo-changing");
    };

    image.onerror = () => {
      caption.textContent =
        "Please check the photo filename: " + photos[currentPhoto];
      image.classList.remove("photo-changing");
    };

    caption.textContent =
      captions[currentPhoto] || "Beautiful memories of Debora!";

    updateIndicators();
  }, 400);
}

function updateIndicators() {
  indicators.innerHTML = "";

  photos.forEach((photo, index) => {
    const dot = document.createElement("span");

    if (index === currentPhoto) {
      dot.classList.add("active");
    }

    dot.addEventListener("click", () => {
      showPhoto(index);
      startSlideshow();
    });

    indicators.appendChild(dot);
  });
}

function startSlideshow() {
  clearInterval(timer);

  timer = setInterval(() => {
    showPhoto(currentPhoto + 1);
  }, 4000);
}

document.getElementById("nextPhoto").onclick = () => {
  showPhoto(currentPhoto + 1);
  startSlideshow();
};

document.getElementById("previousPhoto").onclick = () => {
  showPhoto(currentPhoto - 1);
  startSlideshow();
};

// FULLSCREEN

document.getElementById("fullscreenButton").onclick = async () => {
  try {
    if (!document.fullscreenElement) {
      await document.documentElement.requestFullscreen();
    } else {
      await document.exitFullscreen();
    }
  } catch (error) {
    alert("Fullscreen is not available in this browser.");
  }
};


 // MUSIC

async function startMusic() {
  try {
    await audio.play();
    musicPlaying = true;
    musicButton.textContent = "♫ Music Playing | Pause";
  } catch (error) {
    musicPlaying = false;
    musicButton.textContent = "♫ Tap to Play Music";
  }
}

musicButton.onclick = async () => {
  if (musicPlaying) {
    audio.pause();
    musicPlaying = false;
    musicButton.textContent = "♫ Play Music";
  } else {
    await startMusic();
  }
};

// Attempt automatic playback when website opens
startMusic();

// Start automatically after the visitor's first interaction
document.addEventListener("click", () => {
  if (!musicPlaying) startMusic();
}, { once: true });


// CELEBRATION

document.getElementById("celebrateButton").onclick = () => {
  const message = document.getElementById("celebrationMessage");

  message.classList.remove("hidden");
  launchConfetti();
  createHearts();

  message.scrollIntoView({
    behavior: "smooth",
    block: "center"
  });
};

// CONFETTI

function launchConfetti() {
  const colors = [
    "#ffd477",
    "#ff55a7",
    "#ffffff",
    "#c78cff",
    "#ffb8d5"
  ];

  for (let i = 0; i < 180; i++) {
    const piece = document.createElement("div");

    piece.style.position = "fixed";
    piece.style.left = Math.random() * 100 + "vw";
    piece.style.top = "-20px";
    piece.style.width = "9px";
    piece.style.height = "13px";
    piece.style.background =
      colors[Math.floor(Math.random() * colors.length)];
    piece.style.borderRadius = "3px";
    piece.style.zIndex = "99999";
    piece.style.pointerEvents = "none";

    document.body.appendChild(piece);

    const duration = 2500 + Math.random() * 2500;

    piece.animate([
      { transform: "translateY(0) rotate(0deg)", opacity: 1 },
      {
        transform:
          `translateY(${innerHeight + 100}px) rotate(${Math.random() * 1000}deg)`,
        opacity: 0
      }
    ], {
      duration,
      easing: "ease-in"
    });

    setTimeout(() => piece.remove(), duration);
  }
}

// FLOATING HEARTS

function createHearts() {
  for (let i = 0; i < 25; i++) {
    const heart = document.createElement("div");

    heart.textContent = "♥";
    heart.style.position = "fixed";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.bottom = "-40px";
    heart.style.fontSize = 20 + Math.random() * 25 + "px";
    heart.style.color = "#ff6ba9";
    heart.style.zIndex = "99999";
    heart.style.pointerEvents = "none";

    document.body.appendChild(heart);

    const animation = heart.animate([
      { transform: "translateY(0) scale(.5)", opacity: 0 },
      { opacity: 1, offset: .2 },
      {
        transform: `translateY(-${innerHeight + 100}px) scale(1.5)`,
        opacity: 0
      }
    ], {
      duration: 4000,
      easing: "ease-out"
    });

    animation.onfinish = () => heart.remove();
  }
}

// FLOATING SPARKLES

function createSparkles() {
  const container = document.getElementById("sparkles");
  const symbols = ["✦", "✧", "♥", "✿"];

  for (let i = 0; i < 35; i++) {
    const sparkle = document.createElement("span");

    sparkle.textContent =
      symbols[Math.floor(Math.random() * symbols.length)];

    sparkle.style.position = "fixed";
    sparkle.style.left = Math.random() * 100 + "vw";
    sparkle.style.top = Math.random() * 100 + "vh";
    sparkle.style.color = "#ffd477";
    sparkle.style.fontSize = 15 + Math.random() * 20 + "px";
    sparkle.style.pointerEvents = "none";
    sparkle.style.animation = "giftFloat 4s infinite alternate";

    container.appendChild(sparkle);
  }
}

// INITIALIZE

showPhoto(0);
startSlideshow();
createSparkles();
