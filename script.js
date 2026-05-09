const playButton = document.getElementById("playButton");
const music = document.getElementById("birthdaySong");

playButton.addEventListener("click", async () => {
  try {
    await music.play();

    playButton.innerHTML = "🎉 Enjoy The Music!";
    playButton.disabled = true;

    startConfetti();

  } catch (error) {
    console.error("Music failed:", error);
  }
});

function startConfetti() {

  for (let i = 0; i < 180; i++) {
    createConfetti();
  }

}

function createConfetti() {

  const confetti = document.createElement("div");

  confetti.classList.add("confetti");

  confetti.style.left =
    Math.random() * window.innerWidth + "px";

  confetti.style.backgroundColor =
    `hsl(${Math.random() * 360}, 100%, 50%)`;

  confetti.style.width =
    confetti.style.height =
    Math.random() * 12 + 5 + "px";

  confetti.style.animationDuration =
    Math.random() * 3 + 2 + "s";

  document.body.appendChild(confetti);

  setTimeout(() => {
    confetti.remove();
  }, 5000);

}

