// Filters the newsroom grid by story type. Only the "All" view shows the
// newest story as the wide feature card, so a filtered grid stays two-up.
export function initNewsFilter(root) {
  const grid = document.querySelector("[data-news-grid]");
  if (!grid) return;

  const buttons = [...root.querySelectorAll("[data-filter]")];
  const items = [...grid.querySelectorAll("[data-news-type]")];
  const status = document.querySelector("[data-news-status]");
  const featured = items[0];

  function apply(value) {
    let visible = 0;
    items.forEach((item) => {
      const show = value === "all" || item.dataset.newsType === value;
      item.hidden = !show;
      if (show) visible += 1;
    });
    featured?.classList.toggle("news-item--featured", value === "all");

    buttons.forEach((button) => {
      const active = button.dataset.filter === value;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", String(active));
    });

    if (status) status.textContent = `${visible} ${visible === 1 ? "story" : "stories"}`;
  }

  root.addEventListener("click", (event) => {
    const button = event.target.closest("[data-filter]");
    if (button) apply(button.dataset.filter);
  });

  apply("all");
}
