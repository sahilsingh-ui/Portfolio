const themeButton = document.getElementById("theme-btn");

// toggle
themeButton.addEventListener("click", function() {
    const darkMode = document.body.classList.toggle("dark-mode");
    themeButton.textContent = darkMode ? "Light Mode" : "Dark Mode";
    themeButton.setAttribute("aria-pressed", String(darkMode));

});

document.getElementById("year").textContent = new Date().getFullYear();