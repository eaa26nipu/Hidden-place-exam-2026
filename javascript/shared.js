/* ====================================== */
/* DARK - LIGHT MODE TOGGLE               */
/* ====================================== */

const root = document.documentElement;

const themeButtons = document.querySelectorAll(".theme-button, #theme-switch-button");


// Set light or dark mode

function setTheme(dark) {

    root.classList.toggle("dark", dark);

    themeButtons.forEach(function (button) {

        button.setAttribute(
            "aria-label",
            dark ? "Switch to light mode" : "Switch to dark mode"
        );

    });

}


// Load saved theme

setTheme(localStorage.getItem("theme") === "dark");


// Desktop and mobile theme buttons

themeButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        const dark = !root.classList.contains("dark");

        setTheme(dark);

        localStorage.setItem("theme", dark ? "dark" : "light");

    });

});


/* ====================================== */
/* RANDOMIZE ARTWORK BUTTON               */
/* ====================================== */

const randomButtons = document.querySelectorAll(".random-button");

const folderPath = window.location.pathname.includes("/individual-artworks/")
    ? ""
    : "individual-artworks/";

const artworks = [
    folderPath + "eagle.html",
    folderPath + "osprey.html",
    folderPath + "chicken.html",
    folderPath + "rooster.html"
];

randomButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        const randomNumber = Math.floor(Math.random() * artworks.length);
        window.location.href = artworks[randomNumber];
    });
});


/* ====================================== */
/* MOBILE BURGER MENU                     */
/* ====================================== */

const menuButton = document.querySelector("#menu-button");

const mobileMenu = document.querySelector("#mobile-menu");


// Check if the burger menu exists

if (menuButton && mobileMenu) {


    // Open and close burger menu

    menuButton.addEventListener("click", function () {

        mobileMenu.classList.toggle("open");

        const isOpen = mobileMenu.classList.contains("open");

        menuButton.setAttribute("aria-expanded", isOpen);

        menuButton.setAttribute(
            "aria-label",
            isOpen ? "Close menu" : "Open menu"
        );

    });


    // Close menu function

    function closeMenu() {

        mobileMenu.classList.remove("open");

        menuButton.setAttribute("aria-expanded", "false");

        menuButton.setAttribute("aria-label", "Open menu");

    }


    // Close menu when clicking outside

    document.addEventListener("click", function (event) {

        if (
            !mobileMenu.contains(event.target) &&
            !menuButton.contains(event.target)
        ) {

            closeMenu();

        }

    });


    // Close menu when pressing Escape

    document.addEventListener("keydown", function (event) {

        if (
            event.key === "Escape" &&
            mobileMenu.classList.contains("open")
        ) {

            closeMenu();

            menuButton.focus();

        }

    });


    // Close menu when clicking a navigation link

    const mobileLinks = mobileMenu.querySelectorAll("a");

    mobileLinks.forEach(function (link) {

        link.addEventListener("click", closeMenu);

    });


    // Close menu when switching to desktop size

    window.addEventListener("resize", function () {

        if (window.innerWidth >= 1024) {

            closeMenu();

        }

    });

}