/* Historial: filtrado, lista, vista de detalle y eliminación */
function filtered(all) {
  const n = norm(f.n), t = f.t.replace(/\D/g, ""), w = f.s ? weekRange(f.s) : null;
  return recs.filter(r => {
    if (all) return true;
    const d = r.fecha || "";
    if (n && !norm(r.nombre).includes(n)) return false;
    if (t && !(r.telefono || "").replace(/\D/g, "").includes(t)) return false;
    if (f.l && norm(r.nombre).charAt(0) != f.l) return false;
    if (f.a && d.slice(0, 4) != f.a) return false;
    if (f.m && d.slice(5, 7) != f.m) return false;
    if (f.d && d != f.d) return false;
    if (w && (d < w[0] || d > w[1])) return false;
    return true;
  }).sort((a, b) => (a.nombre || "").localeCompare(b.nombre || "", "es", { sensitivity: "base" }));
}
function renderList() {
  const ys = [...new Set([...recs.map(r => (r.fecha || "").slice(0, 4)), f.a].filter(Boolean))].sort().reverse();
  $("fa").innerHTML = '<option value="">Todos</option>' + ys.map(y => '<option>' + y + "</option>").join(""); $("fa").value = f.a;
  const L = filtered();
  $("cnt").textContent = loaded ? L.length + " de " + recs.length + " registros, en orden alfabético" : "Cargando registros…";
  $("dlf").textContent = "Mostrados por el filtro (" + L.length + ")"; $("dla").textContent = "Historial completo (" + recs.length + ")";
  document.querySelectorAll(".dl button").forEach(b => { b.disabled = !(b.dataset.x[1] == "f" ? L.length : recs.length) });
  $("tb").innerHTML = !loaded ? "" : L.length ? L.map(r => '<tr><td data-l="Nombre"><b>' + esc(r.nombre) + '</b></td><td data-l="Teléfono">' + esc(r.telefono) + '</td><td data-l="Edad">' + esc(r.edad) + '</td><td data-l="Fecha">' + fmt(r.fecha) + '</td><td class="act"><button data-a="v" data-id="' + esc(r.id) + '">Ver</button><button data-a="e" data-id="' + esc(r.id) + '">Editar</button><button class="dng" data-a="d" data-id="' + esc(r.id) + '">Eliminar</button></td></tr>').join("") : '<tr><td colspan="5" class="empty">' + (recs.length ? "Ningún registro coincide con los filtros." : "Aún no hay registros. Crea el primero en “Nuevo registro”.") + "</td></tr>";
}
function view(r) {
  let h = "";
  S.forEach(([s, fs]) => {
    const tx = fs.filter(x => x[2] != "chk" && r[x[0]]).map(x => "<dt>" + x[1] + "</dt><dd>" + esc(fval(x, r[x[0]])) + "</dd>").join("");
    const ck = fs.filter(x => x[2] == "chk" && r[x[0]]).map(x => x[1]).join(", ");
    if (tx || ck) h += "<h3>" + s + "</h3><dl>" + tx + (ck ? "<dt>Marcado</dt><dd>" + esc(ck) + "</dd>" : "") + "</dl>";
  });
  ask(r.nombre, h, [["Cerrar", "ghost"], ["Editar", "pri", () => openForm(r)]]);
}
$("tb").onclick = e => {
  const b = e.target.closest("button"); if (!b) return;
  const r = recs.find(x => x.id == b.dataset.id); if (!r) return;
  if (b.dataset.a == "v") view(r);
  if (b.dataset.a == "e") openForm(r);
  if (b.dataset.a == "d") ask("Eliminar registro", "<p>¿Seguro que deseas eliminar el registro de <b>" + esc(r.nombre) + "</b>? Esta acción no se puede deshacer.</p>", [["Cancelar", "ghost"], ["Sí, eliminar", "dngf", async () => {
    try { await del(r.id); note("Registro eliminado", "ok") } catch (x) { note("No se pudo eliminar. Intenta de nuevo", "bad") }
  }]]);
};

$("fmo").innerHTML = '<option value="">Todos</option>' + MES.map((m, i) => '<option value="' + String(i + 1).padStart(2, "0") + '">' + m + "</option>").join("");
$("az").innerHTML = '<button data-l="" class="on">Todas</button>' + "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("").map(c => '<button data-l="' + c.toLowerCase() + '">' + c + "</button>").join("");
$("az").onclick = e => { const b = e.target.closest("button"); if (!b) return; f.l = b.dataset.l;[...$("az").children].forEach(x => x.classList.toggle("on", x == b)); renderList() };
[["fn", "n"], ["ft", "t"]].forEach(([id, k]) => { $(id).oninput = () => { f[k] = $(id).value; renderList() } });
[["fa", "a"], ["fmo", "m"]].forEach(([id, k]) => { $(id).onchange = () => { f[k] = $(id).value; f.d = f.s = ""; syncDate() } });
$("fx").onclick = () => { f = { n: "", t: "", a: "", m: "", s: "", d: "", l: "" };["fn", "ft"].forEach(i => $(i).value = "");[...$("az").children].forEach((x, i) => x.classList.toggle("on", i == 0)); syncDate() };
