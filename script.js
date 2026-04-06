const button = document.getElementById("changeTextBtn");
const message = document.getElementById("message");

button.addEventListener("click", function () {
  message.textContent = "You clicked the button 🔥";
  document.body.style.color = "orange";
});
