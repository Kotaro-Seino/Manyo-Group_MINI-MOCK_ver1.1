document.addEventListener("DOMContentLoaded", function () {
  var track = document.getElementById("hero-track");
  var dotsEl = document.getElementById("hero-dots");
  if (!track || !dotsEl) return;

  var slides = track.children;
  var idx = 0;
  var dots = [];

  for (var i = 0; i < slides.length; i++) {
    (function (i) {
      var dot = document.createElement("button");
      dot.className = "hero__dots__dot" + (i === 0 ? " is-active" : "");
      dot.setAttribute("aria-label", "スライド" + (i + 1));
      dot.addEventListener("click", function () {
        goTo(i);
      });
      dotsEl.appendChild(dot);
      dots.push(dot);
    })(i);
  }

  function goTo(i) {
    idx = i;
    track.style.transform = "translateX(-" + i * 100 + "%)";
    dots.forEach(function (d, j) {
      d.classList.toggle("is-active", j === i);
    });
  }

  setInterval(function () {
    goTo((idx + 1) % slides.length);
  }, 4000);
});
