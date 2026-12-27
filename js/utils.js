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
const fval = (x, v) => x[2] == "money" || x[2] == "calc" ? money(v) : x[2] == "date" ? fmt(v) : v;
/* Total = precios de las secciones SUMAR menos lo abonado en las secciones RESTAR (nunca menor a 0) */
const sumSec = (o, ns) => S.filter(s => ns.includes(s[0])).flatMap(s => s[1]).filter(x => x[2] == "money").reduce((a, x) => a + (Math.round(Number(o[x[0]])) || 0), 0);
const calcTotal = o => Math.max(0, sumSec(o, SUMAR) - sumSec(o, RESTAR));
/* Valor de un campo en un registro (el total se calcula) */
const val = (r, x) => { if (x[2] != "calc") return r[x[0]]; const n = calcTotal(r); return n ? String(n) : "" };
/* Contenido del detalle de un paciente: lo usan la vista previa y el PDF */
function detalle(r) {
    return S.map(([s, fs]) => {
        const rows = fs.filter(x => x[2] != "chk" && val(r, x)).map(x => [x[1], fval(x, val(r, x))]);
        const ck = fs.filter(x => x[2] == "chk" && r[x[0]]).map(x => x[1]).join(", ");
        if (ck) rows.push(["Marcado", ck]);
        return { s, rows };
    }).filter(sec => sec.rows.length);
}
