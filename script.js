// Dynamic year in footer
document.getElementById("year").textContent = new Date().getFullYear();

// Dark mode toggle
const toggleBtn = document.getElementById("theme-toggle");
toggleBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
});

// Form validation
document.getElementById("contact-form").addEventListener("submit", function(e) {
  const email = document.getElementById("email").value;
  if (!email.includes("@")) {
    alert("Please enter a valid email address.");
    e.preventDefault();
  }
});