const images = document.querySelectorAll(".card img");
const fullscreen = document.getElementById("fullscreen");
const fullscreenImg = document.getElementById("fullscreen-img");
const fullscreenDeskripsion = document.getElementById("fullscreen-deskripsion");
const closeBtn = document.querySelector(".close");

images.forEach(img => {
    img.addEventListener("click", () => {
        fullscreen.style.display = "flex";
        fullscreenImg.src = img.src;
        fullscreenDeskripsion.style.display = "block";

        // ambil deskripsi dari <p> dalam card
        const desc = img.parentElement.querySelector("p").innerText;
        fullscreenDeskripsion.innerText = desc;
    });
});

closeBtn.addEventListener("click", () => {
    fullscreen.style.display = "none";
    fullscreenDeskripsion.style.display = "none";
});

fullscreen.addEventListener("click", (e) => {
    if (e.target !== fullscreenImg) {
        fullscreen.style.display = "none";
        fullscreenDeskripsion.style.display = "none";
    }
});