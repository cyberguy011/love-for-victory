
function showLove() {
  const message = document.getElementById("loveMessage");

  message.classList.toggle("hidden");

  if (!message.classList.contains("hidden")) {
    message.scrollIntoView({
      behavior: "smooth",
      block: "center"
    });
  }
}

function createHeart() {
  const heart = document.createElement("div");

  heart.className = "heart";
  heart.innerHTML = "💜";
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.fontSize = (15 + Math.random() * 25) + "px";

  document.getElementById("hearts").appendChild(heart);

  setTimeout(() => heart.remove(), 7000);
}

setInterval(createHeart, 700);


function unlockHeart(event) {
  event.preventDefault();

  const form = document.getElementById("loveQuiz");
  const unlocked = document.getElementById("heartUnlocked");

  if (!form.reportValidity()) {
    return;
  }

  form.style.display = "none";
  unlocked.classList.remove("hidden");

  unlocked.scrollIntoView({
    behavior: "smooth",
    block: "center"
  });

  for (let i = 0; i < 20; i++) {
    setTimeout(createHeart, i * 150);
  }
}

