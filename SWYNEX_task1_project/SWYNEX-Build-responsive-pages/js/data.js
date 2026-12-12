/** Shared CSV loading and validation helpers for the ServiceSpace demo. */
export function parseCSV(text) {
  const rows = [];
  let row = [];
  let value = "";
  let insideQuotes = false;
  const source = String(text ?? "").replace(/^\uFEFF/, "");

  for (let index = 0; index < source.length; index += 1) {
    const character = source[index];
    const next = source[index + 1];

    if (character === '"' && insideQuotes && next === '"') {
      value += '"';
      index += 1;
    } else if (character === '"') {
      insideQuotes = !insideQuotes;
    } else if (character === "," && !insideQuotes) {
      row.push(value.trim());
      value = "";
    } else if ((character === "\n" || character === "\r") && !insideQuotes) {
      if (character === "\r" && next === "\n") index += 1;
      row.push(value.trim());
      if (row.some((cell) => cell !== "")) rows.push(row);
      row = [];
      value = "";
    } else {
      value += character;
    }
  }

  row.push(value.trim());
  if (row.some((cell) => cell !== "")) rows.push(row);
  if (rows.length < 2) return [];

  const headers = rows[0].map((header) => header.trim());
  return rows.slice(1).map((cells) => Object.fromEntries(
    headers.map((header, index) => [header, cells[index] ?? ""])
  ));
}

export function normalizeService(raw) {
  return {
    service_id: String(raw.service_id ?? "").trim(),
    name: String(raw.name ?? "").trim(),
    duration_min: raw.duration_min === "" || raw.duration_min == null ? NaN : Number(raw.duration_min),
    price: raw.price === "" || raw.price == null ? NaN : Number(raw.price),
    available_slot: String(raw.available_slot ?? "").trim()
  };
}

export function validateService(service) {
  const errors = [];
  if (!service.service_id) errors.push("service_id is required");
  if (!service.name) errors.push("name is required");
  if (!Number.isFinite(service.duration_min) || service.duration_min <= 0) errors.push("duration_min must be a positive number");
  if (!Number.isFinite(service.price) || service.price < 0) errors.push("price must be a non-negative number");
  if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(service.available_slot)) errors.push("available_slot must use HH:MM 24-hour time");
  return errors;
}

export function prepareServices(rawRows) {
  const valid = [];
  const rejected = [];
  for (const raw of rawRows) {
    const service = normalizeService(raw);
    const errors = validateService(service);
    if (errors.length === 0) valid.push(service);
    else rejected.push({ service, errors });
  }
  return { services: valid, rejected };
}

export async function loadServices() {
  const response = await fetch("data/practice-data.csv");
  if (!response.ok) throw new Error(`Could not load practice-data.csv (HTTP ${response.status}).`);
  const rawRows = parseCSV(await response.text());
  return prepareServices(rawRows);
}

export function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[character]);
}
