// Salesway Dashboard — light interactions

document.addEventListener("DOMContentLoaded", () => {
  // Sidebar: active state switching
  const navItems = document.querySelectorAll(".sidebar .nav-item");

  navItems.forEach((item) => {
    item.addEventListener("click", (e) => {
      e.preventDefault();
      navItems.forEach((i) => i.classList.remove("nav-item--active"));
      item.classList.add("nav-item--active");
    });
  });

  // Search: "/" keyboard shortcut focuses the search input
  const searchInput = document.getElementById("search-input");

  document.addEventListener("keydown", (e) => {
    if (e.key === "/" && document.activeElement !== searchInput) {
      e.preventDefault();
      searchInput.focus();
    }
  });
});
