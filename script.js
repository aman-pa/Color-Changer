const colors = [
  { name: "red", value: "#e53935", textColor: "#ffffff" },
  { name: "green", value: "#2e7d32", textColor: "#ffffff" },
  { name: "blue", value: "#1e88e5", textColor: "#ffffff" },
  { name: "yellow", value: "#fdd835", textColor: "#111111" },
  { name: "pink", value: "#f48fb1", textColor: "#111111" },
  { name: "purple", value: "#8e24aa", textColor: "#ffffff" }
];

const changeColorBtn = document.getElementById("change-color-btn");
const colorNameEl = document.getElementById("color-name");
let currentColorIndex = -1;

function getNextColorIndex() {
  if (colors.length <= 1) {
    return 0;
  }

  let nextIndex;
  do {
    nextIndex = Math.floor(Math.random() * colors.length);
  } while (nextIndex === currentColorIndex);

  return nextIndex;
}

function changeColor() {
  currentColorIndex = getNextColorIndex();
  const selected = colors[currentColorIndex];

  document.body.style.backgroundColor = selected.value;
  document.body.style.color = selected.textColor;
  colorNameEl.textContent = selected.name;
}

if (changeColorBtn && colorNameEl) {
  changeColorBtn.addEventListener("click", changeColor);
}
