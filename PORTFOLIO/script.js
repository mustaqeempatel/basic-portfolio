// THEME SWITCH
const themeBtn = document.getElementById("themeBtn");
themeBtn.onclick = () => {
  document.body.classList.toggle("dark");
  themeBtn.textContent = document.body.classList.contains("dark")
    ? "Light Mode"
    : "Dark Mode";
};

// PROJECT FILTER
function filterProjects(type) {
  document.querySelectorAll(".card").forEach((card) => {
    card.style.display =
      type === "all" || card.dataset.type === type ? "block" : "none";
  });
}

// SKILL BAR ANIMATION on scroll
const progressBars = document.querySelectorAll(".progress");

function animateSkills() {
  progressBars.forEach((bar) => {
    const value = bar.getAttribute("data-progress");
    const position = bar.getBoundingClientRect().top;
    if (position < window.innerHeight - 100) {
      bar.style.width = value + "%";
    }
  });
}

window.addEventListener("scroll", animateSkills);
