/* Formulario de historia clínica: crear y editar registros */
function fld([k, l, t, w], v) {
  if (t == "chk") return '<label class="ck"><input type="checkbox" name="' + k + '"' + (v ? " checked" : "") + '>' + l + '</label>';
  return '<label' + (w ? ' class="w"' : "") + '>' + l + '<input name="' + k + '" type="' + (t || "text").replace("money", "text") + '" value="' + esc(t == "money" ? whole(v) : v) + '"' + (t == "number" ? ' min="0" max="120"' : t == "money" ? ' inputmode="numeric" autocomplete="off" data-money' : "") + '></label>';
}
/* Quita " O.I." u " O.D." de la etiqueta cuando el campo ya está dentro de su columna */
const short = l => l.replace(/\s*O\.[DI]\.$/, "");
function sectionHTML(h, fs, r) {
  const head = "<fieldset><legend>" + h + "</legend>";
  if (!fs.some(x => x[4])) return head + '<div class="g">' + fs.map(x => fld(x, r[x[0]])).join("") + "</div></fieldset>";
  const side = s => fs.filter(x => x[4] == s).map(x => fld([x[0], short(x[1]), x[2], x[3]], r[x[0]])).join("");
  const rest = fs.filter(x => !x[4]);
  return head + '<div class="eyes"><div class="eye"><h4>Ojo izquierdo (O.I.)</h4>' + side("I") + '</div><div class="eye"><h4>Ojo derecho (O.D.)</h4>' + side("D") + "</div></div>"
    + (rest.length ? '<h4 class="amb">' + (rest.every(x => /A\.O\.$/.test(x[1])) ? "Ambos ojos (A.O.)" : "General") + '</h4><div class="g">' + rest.map(x => fld(x, r[x[0]])).join("") + "</div>" : "") + "</fieldset>";
}
function openForm(r) {
  edId = r ? r.id : null; r = r || { fecha: ymd(new Date()) };
  $("ttl").textContent = edId ? "Editar registro" : "Nuevo registro";
  $("flds").innerHTML = S.map(([h, fs]) => sectionHTML(h, fs, r)).join("");
  show("N"); scrollTo(0, 0);
}
/* Los campos de precio solo aceptan pesos enteros */
$("flds").addEventListener("input", e => {
  if (e.target.dataset.money !== undefined) e.target.value = e.target.value.replace(/\..*$/, "").replace(/\D/g, "");
});
function collect() {
  const o = {}; S.forEach(([, fs]) => fs.forEach(([k, , t]) => { const e = $("frm").elements[k]; o[k] = t == "chk" ? e.checked : e.value.trim() })); return o;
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
