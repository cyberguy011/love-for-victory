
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

