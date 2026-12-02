const roleFilter = document.getElementById("role-filter");
const cards = document.querySelectorAll(".card");
const noResults = document.getElementById("no-results");

function filterCards() {
  const selected = roleFilter.value;
  let visible = 0;

  cards.forEach((card) => {
    const roles = card.dataset.roles.split(",").map((role) => role.trim());
    const show = selected === "all" || roles.includes(selected);

    card.classList.toggle("hidden", !show);
    if (show) visible++;
  });

  noResults.hidden = visible > 0;
}

roleFilter.addEventListener("change", filterCards);

// Reset on load so a browser-restored selection stays in sync with the cards
filterCards();