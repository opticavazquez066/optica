/* Utilidades generales */
const $ = id => document.getElementById(id);
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const norm = s => (s || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
const ymd = d => d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
const fmt = s => s ? s.split("-").reverse().join("/") : "";
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
function weekRange(s) {
    const d = new Date(s + "T00:00:00"), a = new Date(d); a.setDate(d.getDate() - ((d.getDay() + 6) % 7));
    const b = new Date(a); b.setDate(a.getDate() + 6); return [ymd(a), ymd(b)];
}
/* Formato de precio (pesos mexicanos, sin decimales) y valor a mostrar de un campo */
const whole = v => v === "" || v == null || isNaN(v) ? "" : String(Math.round(Number(v)));
const money = v => whole(v) === "" ? "" : Number(whole(v)).toLocaleString("es-MX", { style: "currency", currency: "MXN", minimumFractionDigits: 0, maximumFractionDigits: 0 });
const fval = (x, v) => x[2] == "money" ? money(v) : v;
