const roleFilter = document.getElementById("role-filter");
const matchMode = document.getElementById("match-mode");
const chipsBox = document.getElementById("role-chips");
const clearButton = document.getElementById("clear-filters");
const cards = document.querySelectorAll(".card");
const noResults = document.getElementById("no-results");
const resultCount = document.getElementById("result-count");

const states = {};
const STATE_ORDER = ["none", "include", "exclude"];
const SYMBOLS = { none: "", include: "+ ", exclude: "− " };

Array.from(roleFilter.options)
  .filter((option) => option.value !== "all")
  .forEach((option) => {
    const role = option.value;
    states[role] = "none";

    const chip = document.createElement("button");
    chip.type = "button";
    chip.className = "chip";
    chip.dataset.role = role;
    chip.addEventListener("click", () => {
      const next = (STATE_ORDER.indexOf(states[role]) + 1) % STATE_ORDER.length;
      states[role] = STATE_ORDER[next];
      updateChip(chip);
      filterCards();
    });
    updateChip(chip);
    chipsBox.appendChild(chip);
  });

function updateChip(chip) {
  const role = chip.dataset.role;
  const state = states[role];
  chip.dataset.state = state;
  chip.textContent = SYMBOLS[state] + role;
  const label = { none: "not filtered", include: "included", exclude: "excluded" }[state];
  chip.setAttribute("aria-label", role + ", " + label);
}

function filterCards() {
  const selected = roleFilter.value;
  const included = Object.keys(states).filter((role) => states[role] === "include");
  const excluded = Object.keys(states).filter((role) => states[role] === "exclude");
  const needAll = matchMode.value === "all";
  let visible = 0;

  cards.forEach((card) => {
    const roles = card.dataset.roles.split(",").map((role) => role.trim());

    const passesDropdown = selected === "all" || roles.includes(selected);
    const passesInclude =
      included.length === 0 ||
      (needAll
        ? included.every((role) => roles.includes(role))
        : included.some((role) => roles.includes(role)));
    const passesExclude = !excluded.some((role) => roles.includes(role));

    const show = passesDropdown && passesInclude && passesExclude;
    card.classList.toggle("hidden", !show);
    if (show) visible++;
  });

  noResults.hidden = visible > 0;
  resultCount.textContent = "Showing " + visible + " of " + cards.length + " Warframes";
}

function clearFilters() {
  roleFilter.value = "all";
  matchMode.value = "all";
  chipsBox.querySelectorAll(".chip").forEach((chip) => {
    states[chip.dataset.role] = "none";
    updateChip(chip);
  });
  filterCards();
}

roleFilter.addEventListener("change", filterCards);
matchMode.addEventListener("change", filterCards);
clearButton.addEventListener("click", clearFilters);

clearFilters();