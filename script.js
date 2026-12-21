// ============================================================
// PERSONALISE YOUR WEBSITE HERE — edit the text inside quotes.
// Put your own photos in the images folder and update filenames.
// ============================================================
const girlfriend = {
  name: "T.Dina Dayana",
  nickname: "Sayang",
  loveMessage: `I just want you to know how much you mean to me.
Thank you for being you, for making me smile, and for bringing so much happiness into my life.

I may not always find the perfect words, but I hope you never doubt how special you are to me. I want to keep making memories with you, laughing with you, and choosing you every day.

I love you, sayang. Always. ♡`,
  memories: [
    { image: "images/memory1.jpg", title: "One of my favourite days", caption: "A moment I wish I could replay." },
    { image: "images/memory2.jpg", title: "Your lovely smile", caption: "My favourite view, always." },
    { image: "images/memory3.jpg", title: "Us being us", caption: "Here's to many more memories." }
  ],
  reasons: [
    "Your smile can make even an ordinary day feel special.",
    "I love how you make me laugh without even trying.",
    "You make the little moments mean so much.",
    "I love your kindness and the way you care.",
    "I can be myself when I'm with you.",
    "Simply because you're you, and that's more than enough."
  ],
  surpriseMessage: "If I had to choose all over again, I'd still choose you. Every single time. ❤️"
};

// Put your own text and photos in the settings above.
document.title = `For ${girlfriend.nickname} ♡`;
document.getElementById("heroName").textContent = girlfriend.name;
document.getElementById("letterPreview").textContent = girlfriend.loveMessage.split("\n")[0];
document.getElementById("fullLetterText").textContent = girlfriend.loveMessage;
document.getElementById("surpriseMessage").textContent = girlfriend.surpriseMessage;

// Create the memory photo cards.
const memoryGrid = document.getElementById("memoryGrid");
girlfriend.memories.forEach((memory, index) => {
  const card = document.createElement("article");
  card.className = "memory-card";
  card.style.setProperty("--tilt", index % 2 === 0 ? "-1.5deg" : "1.5deg");
  card.innerHTML = `
    <img src="${memory.image}" alt="${memory.title}"
      onerror="this.style.opacity='.15'; this.alt='Add your photo: ${memory.image}'">
    <h3></h3><p></p>`;
  card.querySelector("h3").textContent = memory.title;
  card.querySelector("p").textContent = memory.caption;
  memoryGrid.appendChild(card);
});

// Create the reasons cards.
const reasonIcons = ["♡", "✿", "☀", "✧", "♥", "∞"];
const reasonsGrid = document.getElementById("reasonsGrid");
girlfriend.reasons.forEach((reason, index) => {
  const card = document.createElement("article");
  card.className = "reason-card";
  const icon = document.createElement("span");
  icon.textContent = reasonIcons[index % reasonIcons.length];
  const text = document.createElement("p");
  text.textContent = reason;
  card.append(icon, text);
  reasonsGrid.appendChild(card);
});

// Open the letter by clicking or pressing Enter/Space.
const envelope = document.getElementById("envelope");
function openLetter() {
  envelope.classList.toggle("open");
  document.getElementById("fullLetter").classList.toggle("hidden");
}
envelope.addEventListener("click", openLetter);
envelope.addEventListener("keydown", event => {
  if (event.key === "Enter" || event.key === " ") {
    event.preventDefault();
    openLetter();
  }
});

// Surprise button: reveal the message and send some hearts floating up.
document.getElementById("surpriseButton").addEventListener("click", () => {
  document.getElementById("surpriseMessage").classList.remove("hidden");
  for (let i = 0; i < 18; i++) {
    setTimeout(createHeart, i * 90);
  }
});

function createHeart() {
  const heart = document.createElement("span");
  heart.className = "float-heart";
  heart.textContent = ["♥", "♡", "✧"][Math.floor(Math.random() * 3)];
  heart.style.left = `${Math.random() * 100}%`;
  heart.style.fontSize = `${14 + Math.random() * 22}px`;
  document.getElementById("floatingHearts").appendChild(heart);
  setTimeout(() => heart.remove(), 5200);
}

// A few gentle hearts appear now and then.
setInterval(() => {
  if (Math.random() > 0.45) createHeart();
}, 1700);

// Mobile navigation.
document.getElementById("menuToggle").addEventListener("click", () => {
  document.getElementById("navLinks").classList.toggle("show");
});
document.querySelectorAll("#navLinks a").forEach(link => {
  link.addEventListener("click", () => document.getElementById("navLinks").classList.remove("show"));
});
