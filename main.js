document.addEventListener("DOMContentLoaded", () => {
  // Theme Toggling Logic
  const themeToggleBtn = document.getElementById("theme-toggle");
  const icon = themeToggleBtn.querySelector("i");

  // Check saved theme
  const currentTheme = localStorage.getItem("theme")
    ? localStorage.getItem("theme")
    : null;

  if (currentTheme) {
    document.documentElement.setAttribute("data-theme", currentTheme);
    if (currentTheme === "dark") {
      icon.classList.replace("fa-moon", "fa-sun");
    }
  } else {
    // System preference
    if (
      window.matchMedia &&
      window.matchMedia("(prefers-color-scheme: dark)").matches
    ) {
      document.documentElement.setAttribute("data-theme", "dark");
      icon.classList.replace("fa-moon", "fa-sun");
    }
  }

  themeToggleBtn.addEventListener("click", () => {
    let theme = document.documentElement.getAttribute("data-theme");
    if (theme === "dark") {
      document.documentElement.removeAttribute("data-theme");
      localStorage.setItem("theme", "light");
      icon.classList.replace("fa-sun", "fa-moon");
    } else {
      document.documentElement.setAttribute("data-theme", "dark");
      localStorage.setItem("theme", "dark");
      icon.classList.replace("fa-moon", "fa-sun");
    }
  });
});
