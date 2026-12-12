
// Dark-light mode toggle

const themeButton = document.querySelector("#theme");
const themeIcon = document.querySelector("#theme-icon");
const root = document.documentElement;

// Function for changing the theme
function setTheme(dark) {
    if (dark) {
        root.classList.add("dark");
        themeIcon.src = document.body.dataset.prefix + "images/sun.svg";
        themeButton.setAttribute("aria-label", "Switch to light mode");
    } else {
        root.classList.remove("dark");
        themeIcon.src = document.body.dataset.prefix + "images/moon.svg";
        themeButton.setAttribute("aria-label", "Switch to dark mode");
    }
}

// Load the previously selected theme
setTheme(localStorage.getItem("theme") === "dark");

// Change theme when clicking the button
themeButton.addEventListener("click", function () {
    const dark = !root.classList.contains("dark");

    setTheme(dark);

    if (dark) {
        localStorage.setItem("theme", "dark");
    } else {
        localStorage.setItem("theme", "light");
    }
});

// Randomize artwork button
let folderPath = "individual-artworks/";

if (window.location.pathname.includes("/individual-artworks/")) {
    folderPath = "";
}

const artworks = [
    folderPath + "eagle.html",
    folderPath + "osprey.html",
    folderPath + "chicken.html",
    folderPath + "rooster.html"
];