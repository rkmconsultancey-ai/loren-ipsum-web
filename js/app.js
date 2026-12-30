const texts = [
  "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
  "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur."
];
let idx = 0;
document.getElementById("cycleTextBtn").addEventListener("click", () => {
  idx = (idx + 1) % texts.length;
  document.getElementById("heroCopy").textContent = texts[idx];
});
document.querySelectorAll(".filter-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    const cat = btn.dataset.filter;
    document.querySelectorAll(".card").forEach(c => {
      c.style.display = (cat === "all" || c.dataset.category === cat) ? "block" : "none";
    });
  });
});
