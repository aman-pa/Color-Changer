function changeColor() {
  const colors = ["red", "green", "blue", "yellow", "pink", "purple"];
  const random = Math.floor(Math.random() * colors.length);
  document.body.style.backgroundColor = colors[random];
}
