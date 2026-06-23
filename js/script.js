const images = [
  "images/collage.png",
  "images/hero_music.png",
  "images/hero_dance.png",
  "images/hero_yoga.png"
];

let index = 0;
const slider = document.getElementById("slider");

setInterval(() => {

  slider.style.opacity = "0";

  setTimeout(() => {
    index = (index + 1) % images.length;
    slider.src = images[index];
    slider.style.opacity = "1";
  }, 1000);

}, 5000);