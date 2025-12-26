const msgInput = document.getElementById("msgInput");
const nameInput = document.getElementById("nameInput");

const cardMsg = document.getElementById("cardMsg");
const cardName = document.getElementById("cardName");
const stickerArea = document.getElementById("stickerArea");

msgInput.addEventListener("input", () => {
  cardMsg.innerHTML = msgInput.value.replace(/\n/g, "<br>");
});

nameInput.addEventListener("input", () => {
  cardName.textContent = nameInput.value || "Eeshika";
});

function addSticker(emoji) {
  const span = document.createElement("span");
  span.textContent = emoji;
  span.style.margin = "5px";
  span.style.cursor = "pointer";

  // remove sticker on click
  span.onclick = () => span.remove();

  stickerArea.appendChild(span);
}
