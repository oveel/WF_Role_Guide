const nameSearch = document.getElementById("name-search");
const roleFilter = document.getElementById("role-filter");
const primaryFilter = document.getElementById("primary-filter");
const includeBox = document.getElementById("include-roles");
const excludeBox = document.getElementById("exclude-roles");
const clearButton = document.getElementById("clear-filters");
const cards = document.querySelectorAll(".card");
const noResults = document.getElementById("no-results");
const resultCount = document.getElementById("result-count");

const primaryRoles = new Set(Array.from(cards).map((card) => card.dataset.primary));
Array.from(roleFilter.options)
  .filter((option) => primaryRoles.has(option.value))
  .forEach((option) => {
    primaryFilter.add(new Option(option.value, option.value));
  });

function addCheckbox(container, role, opposite) {
  const label = document.createElement("label");
  label.className = "role-check";

  const text = document.createElement("span");
  text.textContent = role;

  const box = document.createElement("input");
  box.type = "checkbox";
  box.value = role;
  box.addEventListener("change", () => {
    if (box.checked) {
      const other = opposite().querySelector('input[value="' + CSS.escape(role) + '"]');
      if (other) other.checked = false;
    }
    filterCards();
  });

  label.append(text, box);
  container.appendChild(label);
}

Array.from(roleFilter.options)
  .filter((option) => option.value !== "all")
  .forEach((option) => {
    addCheckbox(includeBox, option.value, () => excludeBox);
    addCheckbox(excludeBox, option.value, () => includeBox);
  });

function checkedRoles(container) {
  return Array.from(container.querySelectorAll("input:checked")).map((box) => box.value);
}

function filterCards() {
  const query = nameSearch.value.trim().toLowerCase();
  const selected = roleFilter.value;
  const selectedPrimary = primaryFilter.value;
  const included = checkedRoles(includeBox);
  const excluded = checkedRoles(excludeBox);
  let visible = 0;

  cards.forEach((card) => {
    const roles = card.dataset.roles.split(",").map((role) => role.trim());

    const name = card.querySelector(".card-name").textContent.toLowerCase();
    const passesName = name.includes(query);
    const passesPrimary = selectedPrimary === "all" || card.dataset.primary === selectedPrimary;
    const passesDropdown = selected === "all" || roles.includes(selected);
    const passesInclude = included.every((role) => roles.includes(role));
    const passesExclude = !excluded.some((role) => roles.includes(role));

    const show = passesName && passesPrimary && passesDropdown && passesInclude && passesExclude;
    card.classList.toggle("hidden", !show);
    if (show) visible++;
  });

  noResults.hidden = visible > 0;
  resultCount.textContent = "Showing " + visible + " of " + cards.length + " Warframes";
}

function clearFilters() {
  nameSearch.value = "";
  roleFilter.value = "all";
  primaryFilter.value = "all";
  document.querySelectorAll(".role-check input").forEach((box) => {
    box.checked = false;
  });
  filterCards();
}

nameSearch.addEventListener("input", filterCards);
roleFilter.addEventListener("change", filterCards);
primaryFilter.addEventListener("change", filterCards);
clearButton.addEventListener("click", clearFilters);

clearFilters();
