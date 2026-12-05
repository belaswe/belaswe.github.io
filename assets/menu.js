// Menu: the pages inside Research open under it.
// With a mouse they open on hover (style.css). The small arrow beside "Research"
// opens and closes them by click, tap or keyboard; Escape or a click elsewhere closes.
(function () {
  document.documentElement.classList.add("js");
  var box = document.querySelector(".has-sub");
  if (!box) return;
  var btn = box.querySelector(".sub-toggle");

  function set(open) {
    box.classList.toggle("open", open);
    btn.setAttribute("aria-expanded", open ? "true" : "false");
  }

  btn.addEventListener("click", function () {
    set(!box.classList.contains("open"));
  });
  document.addEventListener("click", function (e) {
    if (!box.contains(e.target)) set(false);
  });
  box.addEventListener("focusout", function (e) {
    if (e.relatedTarget && !box.contains(e.relatedTarget)) set(false);
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && box.classList.contains("open")) {
      set(false);
      btn.focus();
    }
  });
})();
