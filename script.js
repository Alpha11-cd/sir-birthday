const scenes = [...document.querySelectorAll(".scene")];
const stepNumber = document.querySelector("#step-number");
const confettiContainers = [...document.querySelectorAll(".confetti")];
const balloons = [...document.querySelectorAll(".balloon")];
const birthdayCake = document.querySelector(".birthday-cake");
const wishButton = document.querySelector("[data-wish]");
const balloonNext = document.querySelector("#balloon-next");
const balloonMessage = document.querySelector("#balloon-message");
const wishMessage = document.querySelector("#cake-wish-message");
const popTimers = new Map();
let currentScene = 0;

function showScene(index) {
  currentScene = index;

  scenes.forEach((scene, sceneIndex) => {
    const isActive = sceneIndex === index;
    scene.hidden = !isActive;
    scene.classList.toggle("scene-active", isActive);
  });

  stepNumber.textContent = String(index + 1).padStart(2, "0");

  if (index >= 2) {
    const confettiContainer = confettiContainers[index - 2];
    confettiContainer.replaceChildren();
    for (let piece = 0; piece < 36; piece += 1) {
      const confetti = document.createElement("span");
      confetti.className = "confetti-piece";
      confetti.style.left = `${(piece * 47 + 13) % 100}%`;
      confetti.style.animationDelay = `${(piece % 12) * 0.19}s`;
      confetti.style.animationDuration = `${3.2 + (piece % 5) * 0.35}s`;
      confettiContainer.append(confetti);
    }
  }
}

document.querySelectorAll("[data-next]").forEach((button) => {
  button.addEventListener("click", () => {
    if (currentScene < scenes.length - 1) {
      showScene(currentScene + 1);
    }
  });
});

document.querySelector(".wordmark").addEventListener("click", (event) => {
  event.preventDefault();
  resetParty();
  showScene(0);
});

document.querySelectorAll(".replay-link").forEach((button) => {
  button.addEventListener("click", () => {
    resetParty();
    showScene(0);
  });
});

balloons.forEach((balloon) => {
  balloon.addEventListener("click", () => {
    if (balloon.disabled) {
      return;
    }

    balloon.disabled = true;
    balloon.classList.add("popped");
    const timer = window.setTimeout(() => {
      balloon.hidden = true;
      popTimers.delete(balloon);
    }, 280);
    popTimers.set(balloon, timer);

    if (balloons.every((item) => item.disabled)) {
      balloonMessage.textContent = "All popped! Now, on to the cake.";
      balloonNext.disabled = false;
    }
  });
});

wishButton.addEventListener("click", () => {
  birthdayCake.classList.add("blown");
  wishButton.disabled = true;
  wishButton.querySelector("span").textContent = "Wish granted!";
  wishMessage.textContent = "May the year ahead be your best one yet!";
});

function resetParty() {
  balloons.forEach((balloon) => {
    window.clearTimeout(popTimers.get(balloon));
    popTimers.delete(balloon);
    balloon.disabled = false;
    balloon.hidden = false;
    balloon.classList.remove("popped");
  });
  balloonNext.disabled = true;
  balloonMessage.textContent = "";
  birthdayCake.classList.remove("blown");
  wishButton.disabled = false;
  wishButton.querySelector("span").textContent = "Make a wish & blow!";
  wishMessage.textContent = "";
}
