document.addEventListener("DOMContentLoaded", () => {
  const content = document.getElementById("cau2");
  const button = document.getElementById("toggleBtn");

  button.addEventListener("click", () => {
    content.classList.toggle("hidden");
  });
});