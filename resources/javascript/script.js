const button = document.getElementById("theme-toggle");
const body = document.body;

button.addEventListener("click", () => {
  body.classList.toggle("light-mode");
  if (body.classList.contains("light-mode")) {
    button.innerText = "🌙 Dark";
  } else {
    button.innerText = "☀️ Light";
  }
});
