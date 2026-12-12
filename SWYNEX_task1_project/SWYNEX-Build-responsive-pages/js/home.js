import { loadServices } from "./data.js";

const stats = document.querySelector("#home-stats");
const heroCount = document.querySelector("#hero-count");

try {
  const { services, rejected } = await loadServices();
  const groups = new Set(services.map((service) => service.name));
  const slots = new Set(services.map((service) => service.available_slot));
  heroCount.textContent = String(services.length);
  stats.innerHTML = `
    <div class="stat-card"><span class="stat-label">Available services</span><strong>${services.length}</strong><span class="stat-foot">Valid sample records</span></div>
    <div class="stat-card"><span class="stat-label">Service groups</span><strong>${groups.size}</strong><span class="stat-foot">Based on supplied names</span></div>
    <div class="stat-card"><span class="stat-label">Available time slots</span><strong>${slots.size}</strong><span class="stat-foot">Distinct supplied slots</span></div>`;
  if (rejected.length) console.warn(`${rejected.length} invalid record(s) were excluded.`, rejected);
} catch (error) {
  stats.innerHTML = `<div class="stat-card stat-error" role="alert">Service data could not be loaded. Run this project through a local web server and check the data folder.</div>`;
  heroCount.textContent = "—";
  console.error(error);
}
