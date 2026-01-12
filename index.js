function bindOrderNow() {
  const btn = document.getElementById("orderBtn");
  const panel = document.getElementById("orderPanel");
  const chev = document.getElementById("orderChevron");

  if (!btn || !panel) {
    console.warn("Order dropdown: #orderBtn or #orderPanel not found");
    return;
  }

  btn.setAttribute("aria-expanded", "false");

  const close = () => {
    panel.classList.remove("open");
    btn.setAttribute("aria-expanded", "false");
    if (chev) chev.textContent = "▼";
  };

  const open = () => {
    panel.classList.add("open");
    btn.setAttribute("aria-expanded", "true");
    if (chev) chev.textContent = "▲";
  };

  const toggle = (e) => {
    e.preventDefault();
    e.stopPropagation();
    panel.classList.contains("open") ? close() : open();
  };

  btn.addEventListener("click", toggle);

  document.addEventListener("click", (e) => {
    if (!panel.contains(e.target) && !btn.contains(e.target)) close();
  });

  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") close();
  });

  panel.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", close);
  });
}
document.addEventListener("DOMContentLoaded", () => {
  bindOrderNow();
});
