
// Dark-light mode toggle

const root = document.documentElement;
const themeButton = document.querySelector("#theme-switch-button");

function setTheme(dark) {
    root.classList.toggle("dark", dark);

    if (themeButton) {
        themeButton.setAttribute("aria-label", dark ? "Switch to light mode" : "Switch to dark mode");
    }
}

setTheme(localStorage.getItem("theme") === "dark");

if (themeButton) {
    themeButton.addEventListener("click", function () {
        const dark = !root.classList.contains("dark");

        setTheme(dark);
        localStorage.setItem("theme", dark ? "dark" : "light");
    });
}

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