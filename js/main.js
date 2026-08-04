document.addEventListener("DOMContentLoaded", function () {
  var path = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".tabbar__item").forEach(function (item) {
    if (item.dataset.page === path) {
      item.classList.add("is-active");
    }
  });
});
