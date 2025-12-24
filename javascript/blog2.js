  const hamburger = document.getElementById("hamburger");
  const navMenu = document.getElementById("nav-menu");

  hamburger.addEventListener("click", (e) => {
    e.stopPropagation(); // stop body click
    navMenu.classList.toggle("active");
  });

  document.addEventListener("click", () => {
    navMenu.classList.remove("active");
  });

  navMenu.addEventListener("click", (e) => {
    e.stopPropagation(); // prevent closing when clicking menu
  });