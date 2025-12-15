// toggle class active
const navbarNav = document.querySelector(".navbar-nav");
// ketika #h-menu di klik
document.querySelector("#h-menu").onclick = () => {
  navbarNav.classList.toggle("active");
};
// klik di luar sidebar untuk menghilangkan navbar
const hMenu = document.querySelector("#h-menu");
document.addEventListener("click", function (e) {
  if (!hMenu.contains(e.target) && !navbarNav.contains(e.target)) {
    navbarNav.classList.remove("active");
  }
});
