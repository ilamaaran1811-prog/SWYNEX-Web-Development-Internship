import { loadServices, escapeHTML } from "./data.js";

const container = document.querySelector("#service-detail");
const serviceId = new URLSearchParams(window.location.search).get("id");

try {
  const { services } = await loadServices();
  const service = services.find((item) => item.service_id === serviceId);
  if (!service) {
    container.className = "notice-box detail-not-found";
    container.setAttribute("aria-busy", "false");
    container.innerHTML = `<h1>Service not found</h1><p>We couldn't find a matching service ID in the supplied practice data.</p><a class="button button-primary" href="services.html">Return to services</a>`;
  } else {
    document.title = `${service.name} | ServiceSpace`;
    container.className = "detail-card";
    container.setAttribute("aria-busy", "false");
    container.innerHTML = `
      <div class="detail-visual" aria-hidden="true"><span class="detail-orbit"></span><span class="detail-symbol">✦</span><span class="detail-visual-caption">SERVICE DETAILS</span></div>
      <div class="detail-content">
        <span class="service-tag">${escapeHTML(service.name)}</span>
        <h1>${escapeHTML(service.name)}<span class="heading-period">.</span></h1>
        <p class="detail-description">A sample service listing from the supplied synthetic practice dataset.</p>
        <p class="detail-id">Reference ID: <strong>${escapeHTML(service.service_id)}</strong></p>
        <div class="detail-facts"><div><span class="meta-label">Duration</span><strong>${service.duration_min} minutes</strong></div><div><span class="meta-label">Price</span><strong>${service.price}</strong></div><div><span class="meta-label">Available slot</span><strong>${escapeHTML(service.available_slot)}</strong></div></div>
        <div class="demo-note"><strong>Practice demo only</strong><p>This page displays supplied sample data. It does not create or confirm a real booking.</p></div>
        <a class="button button-primary" href="services.html">Back to service list <span aria-hidden="true">→</span></a>
      </div>`;
  }
} catch (error) {
  container.className = "notice-box detail-not-found";
  container.setAttribute("aria-busy", "false");
  container.textContent = "Service data could not be loaded. Start the local server from the project folder and try again.";
  console.error(error);
}
