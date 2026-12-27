/* Formulario de historia clínica: crear y editar registros */
function fld([k, l, t, w, , sh], v) {
  if (t == "chk") return '<label class="ck"><input type="checkbox" name="' + k + '"' + (v ? " checked" : "") + '>' + l + '</label>';
  const c = (w ? "w" : "") + (sh ? " pre" : "");
  return '<label' + (c ? ' class="' + c.trim() + '"' : "") + '><span>' + (sh || l) + '</span><input name="' + k + '" type="' + ({ money: "text", calc: "text" }[t] || t || "text") + '"' + (sh ? ' aria-label="' + esc(l) + '"' : "") + ' value="' + esc(t == "money" ? whole(v) : t == "calc" ? money(v || 0) : v) + '"' + (t == "number" ? ' min="0" max="120"' : t == "money" ? ' inputmode="numeric" autocomplete="off" data-money' : t == "calc" ? ' readonly data-calc' : "") + '></label>';
}
/* Quita " O.I." u " O.D." de la etiqueta cuando el campo ya está dentro de su columna */
const short = l => l.replace(/\s*O\.[DI]\.$/, "");
function sectionHTML(h, fs, r) {
  const pairs = fs.some(x => x[2] == "money") && fs.some(x => !x[2] || x[2] == "text");
  const head = "<fieldset" + (pairs ? ' class="pairs"' : "") + "><legend>" + h + "</legend>";
  if (!fs.some(x => x[4])) return head + '<div class="g">' + fs.map(x => fld(x, val(r, x))).join("") + "</div></fieldset>";
  const side = s => fs.filter(x => x[4] == s).map(x => fld([x[0], short(x[1]), x[2], x[3]], r[x[0]])).join("");
  const rest = fs.filter(x => !x[4]);
  return head + '<div class="eyes"><div class="eye"><h4>Ojo izquierdo (O.I.)</h4>' + side("I") + '</div><div class="eye"><h4>Ojo derecho (O.D.)</h4>' + side("D") + "</div></div>"
    + (rest.length ? '<h4 class="amb">' + (rest.every(x => /A\.O\.$/.test(x[1])) ? "Ambos ojos (A.O.)" : "General") + '</h4><div class="g">' + rest.map(x => fld(x, val(r, x))).join("") + "</div>" : "") + "</fieldset>";
}
function openForm(r) {
  edId = r ? r.id : null; r = r || { fecha: ymd(new Date()) };
  $("ttl").textContent = edId ? "Editar registro" : "Nuevo registro";
  $("flds").innerHTML = S.map(([h, fs]) => sectionHTML(h, fs, r)).join("");
  updTotal(); show("N"); scrollTo(0, 0);
}
/* Los campos de precio solo aceptan pesos enteros y el total se actualiza al escribir */
$("flds").addEventListener("input", e => {
  if (e.target.dataset.money !== undefined) e.target.value = e.target.value.replace(/\..*$/, "").replace(/\D/g, "");
  updTotal();
});
function updTotal() {
  const o = collect();
  document.querySelectorAll("#flds [data-calc]").forEach(i => { i.value = money(o[i.name] || 0) });
}
function collect() {
  const o = {}, each = g => S.forEach(([, fs]) => fs.forEach(g));
  each(([k, , t]) => { const e = $("frm").elements[k]; o[k] = t == "chk" ? e.checked : t == "calc" ? "" : e.value.trim() });
  each(([k, , t]) => { if (t == "calc") { const n = calcTotal(o); o[k] = n ? String(n) : "" } });
  return o;
}
async function save(d, isEdit) {
  try { await put({ ...d, id: edId || uid() }); note(isEdit ? "Registro modificado correctamente" : "Registro guardado correctamente", "ok"); show("H") }
  catch (e) { note("No se pudo guardar. Intenta de nuevo", "bad") }
}
$("frm").onsubmit = e => {
  e.preventDefault(); const d = collect();
  if (!d.nombre) { note("Escribe el nombre del paciente", "bad"); $("frm").elements.nombre.focus(); return }
  if (edId) ask("Confirmar modificación", "<p>Se modificará el registro de <b>" + esc(d.nombre) + "</b>. ¿Deseas guardar los cambios?</p>", [["Cancelar", "ghost"], ["Sí, guardar cambios", "pri", () => { note("Guardando modificación…", "warn"); save(d, true) }]]);
  else save(d, false);
};
$("cn").onclick = () => show("H");
