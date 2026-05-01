function enterSite() {
  document.getElementById("intro").style.display = "none";
  document.getElementById("main").style.display = "block";

  let music = document.getElementById("bgMusic");
  music.play();
}

// Countdown
let weddingDate = new Date("Aug 23, 2026 08:00:00").getTime();

setInterval(() => {
  let now = new Date().getTime();
  let diff = weddingDate - now;

  let days = Math.floor(diff / (1000 * 60 * 60 * 24));

  document.getElementById("days").innerHTML = days + " Days";
}, 1000);