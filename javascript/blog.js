document.addEventListener("DOMContentLoaded", function () {
    const hamburger = document.getElementById("hamburger");
    const navMenu = document.getElementById("navMenu");
    const overlay = document.getElementById("overlay");

    hamburger.addEventListener("click", function (e) {
        e.stopPropagation();
        navMenu.classList.toggle("show");
        overlay.classList.toggle("show");
    });

    overlay.addEventListener("click", function () {
        navMenu.classList.remove("show");
        overlay.classList.remove("show");
    });
});
