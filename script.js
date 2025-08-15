// Flow: question -> (if Hayır clicked) trick -> result
const q = document.getElementById("q");
const trick = document.getElementById("trick");
const result = document.getElementById("result");
const evetBtn = document.getElementById("evetBtn");
const hayirBtn = document.getElementById("hayirBtn");
const trickYesBtn = document.getElementById("trickYesBtn");
const btns = document.querySelector(".btns");
const heartStage = document.getElementById("heartStage");

// Ensure heart is hidden until we reach result
heartStage.classList.remove("on");

// 'Hayır' kaçırtma (hala kıpırdıyor)
hayirBtn.addEventListener("mouseover", () => {
  const wrap = btns.getBoundingClientRect();
  const maxX = wrap.width - hayirBtn.offsetWidth;
  const maxY = 52 - hayirBtn.offsetHeight;
  const x = Math.max(0, Math.floor(Math.random() * maxX));
  const y = Math.max(0, Math.floor(Math.random() * Math.max(0, maxY)));
  hayirBtn.style.left = `${x}px`;
  hayirBtn.style.top  = `${y}px`;
});

// 'Hayır' TIKLANIRSA: Kandırdım :) ekranı
hayirBtn.addEventListener("click", () => {
  q.style.display = "none";
  trick.style.display = "block";
});

// Normal 'Evet' tıklanırsa doğrudan sonuca
evetBtn.addEventListener("click", () => {
  q.style.display = "none";
  result.style.display = "block";
  heartStage.classList.add("on");
});

// Kandırmaca ekranındaki 'Evet' tıklanınca da sonuca
trickYesBtn.addEventListener("click", () => {
  trick.style.display = "none";
  result.style.display = "block";
  heartStage.classList.add("on");
});
