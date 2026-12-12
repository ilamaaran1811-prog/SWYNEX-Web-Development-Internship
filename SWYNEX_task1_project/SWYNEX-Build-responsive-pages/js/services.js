import { loadServices, escapeHTML } from "./data.js";

const grid = document.querySelector("#service-grid");
const count = document.querySelector("#result-count");
const message = document.querySelector("#catalog-message");
const searchInput = document.querySelector("#service-search");
const groupFilter = document.querySelector("#group-filter");
const sortOrder = document.querySelector("#sort-order");
const resetButton = document.querySelector("#reset-filters");
let allServices = [];

function renderCard(service) {
  const id = encodeURIComponent(service.service_id);
  return `<article class="service-card">
    <div class="card-topline"><span class="service-tag">${escapeHTML(service.name)}</span><span class="card-spark" aria-hidden="true">✦</span></div>
    <h2>${escapeHTML(service.name)}</h2>
    <p class="service-id">${escapeHTML(service.service_id)}</p>
    <div class="card-meta"><div><span class="meta-label">Duration</span><strong>${service.duration_min} min</strong></div><div><span class="meta-label">Price</span><strong>${service.price}</strong></div></div>
    <div class="slot-row"><span><span aria-hidden="true">◷</span> Available slot</span><strong>${escapeHTML(service.available_slot)}</strong></div>
    <a class="card-link" href="service.html?id=${id}">View details <span aria-hidden="true">→</span></a>
  </article>`;
}

function render() {
  const query = searchInput.value.trim().toLowerCase();
  const group = groupFilter.value;
  let filtered = allServices.filter((service) => {
    const matchesQuery = `${service.name} ${service.service_id} ${service.available_slot}`.toLowerCase().includes(query);
    return matchesQuery && (group === "all" || service.name === group);
  });

  if (sortOrder.value === "price-asc") filtered.sort((a, b) => a.price - b.price);
  if (sortOrder.value === "duration-asc") filtered.sort((a, b) => a.duration_min - b.duration_min);

  count.textContent = `Showing ${filtered.length} of ${allServices.length} services`;
  grid.innerHTML = filtered.map(renderCard).join("");
  grid.setAttribute("aria-busy", "false");
  message.hidden = filtered.length !== 0;
  message.textContent = "No services match your search. Try a different keyword or reset the filters.";
}

try {
  const { services, rejected } = await loadServices();
  allServices = services;
  const groups = [...new Set(services.map((service) => service.name))].sort();
  for (const group of groups) {
    const option = document.createElement("option");
    option.value = group;
    option.textContent = group;
    groupFilter.append(option);
  }
  if (rejected.length) console.warn(`${rejected.length} invalid record(s) were excluded.`, rejected);
  searchInput.addEventListener("input", render);
  groupFilter.addEventListener("change", render);
  sortOrder.addEventListener("change", render);
  resetButton.addEventListener("click", () => {
    searchInput.value = "";
    groupFilter.value = "all";
    sortOrder.value = "default";
    render();
    searchInput.focus();
  });
  render();
} catch (error) {
  count.textContent = "Service data unavailable";
  grid.setAttribute("aria-busy", "false");
  message.hidden = false;
  message.textContent = "The service list could not be loaded. Start the local server from the project folder and check data/practice-data.csv.";
  console.error(error);
}
