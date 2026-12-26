/* Mini calendario desplegable del filtro de fecha */
let cv = new Date(), cmode = "d"; cv.setDate(1);
function inSel(ds) {
    if (f.d) return ds == f.d;
    if (f.s) { const w = weekRange(f.s); return ds >= w[0] && ds <= w[1] }
    if (f.a && f.m) return ds.slice(0, 7) == f.a + "-" + f.m;
    if (f.a) return ds.slice(0, 4) == f.a;
    if (f.m) return ds.slice(5, 7) == f.m;
    return false;
}
function dateLabel() {
    if (f.d) return fmt(f.d);
    if (f.s) { const w = weekRange(f.s); return "Semana " + fmt(w[0]) + " al " + fmt(w[1]) }
    if (f.a && f.m) return MES[+f.m - 1] + " " + f.a;
    if (f.a) return "Año " + f.a;
    if (f.m) return MES[+f.m - 1];
    return "Todas las fechas";
}
function renderCal() {
    const y = cv.getFullYear(), m = cv.getMonth(), first = (new Date(y, m, 1).getDay() + 6) % 7, n = new Date(y, m + 1, 0).getDate(), td = ymd(new Date());
    let g = ["L", "M", "M", "J", "V", "S", "D"].map(x => "<span>" + x + "</span>").join("") + "<span></span>".repeat(first);
    for (let i = 1; i <= n; i++) { const ds = ymd(new Date(y, m, i)); g += '<button type="button" data-ds="' + ds + '" class="' + (inSel(ds) ? "sel " : "") + (ds == td ? "today" : "") + '">' + i + "</button>" }
    $("cp").innerHTML = '<div class="cm">' + [["d", "Día"], ["s", "Semana"]].map(([k, l]) => '<button type="button" data-md="' + k + '"' + (cmode == k ? ' class="on"' : "") + ">" + l + "</button>").join("") + "</div>"
        + '<div class="ch"><button type="button" data-c="p" aria-label="Mes anterior">‹</button><select data-c="m" aria-label="Mes">' + MES.map((x, i) => '<option value="' + i + '"' + (i == m ? " selected" : "") + ">" + x + "</option>").join("") + '</select><input data-c="y" type="number" min="1990" max="2100" value="' + y + '" aria-label="Año"><button type="button" data-c="n" aria-label="Mes siguiente">›</button></div>'
        + '<div class="cg">' + g + '</div><div class="cf"><button type="button" data-c="t">Hoy</button><button type="button" data-c="x">Quitar fecha</button></div>';
}
function toggleCal(o) {
    const cp = $("cp"); o = o === undefined ? cp.hidden : o; cp.hidden = !o; $("cb").setAttribute("aria-expanded", o);
    if (o) { renderCal(); cp.style.left = "0"; const r = cp.getBoundingClientRect(); if (innerWidth > 640 && r.right > innerWidth - 8) cp.style.left = (innerWidth - 8 - r.right) + "px" }
}
function syncDate() { $("fa").value = f.a; $("fmo").value = f.m; $("cb").textContent = dateLabel(); renderCal(); renderList() }
function pick(ds) {
    f.a = f.m = f.d = f.s = "";
    if (cmode == "d") f.d = ds; else if (cmode == "s") f.s = ds; else if (cmode == "m") { f.a = ds.slice(0, 4); f.m = ds.slice(5, 7) } else f.a = ds.slice(0, 4);
    syncDate(); toggleCal(false);
}
$("cb").onclick = e => { e.stopPropagation(); toggleCal() };
$("cp").onclick = e => {
    e.stopPropagation(); const b = e.target.closest("button"); if (!b) return; const c = b.dataset.c;
    if (c == "p" || c == "n") { cv.setMonth(cv.getMonth() + (c == "n" ? 1 : -1)); renderCal() }
    else if (c == "t") { cv = new Date(); cv.setDate(1); pick(ymd(new Date())) }
    else if (c == "x") { f.a = f.m = f.d = f.s = ""; syncDate(); toggleCal(false) }
    else if (b.dataset.md) { cmode = b.dataset.md; renderCal() }
    else if (b.dataset.ds) pick(b.dataset.ds);
};
$("cp").onchange = e => {
    const t = e.target;
    if (t.dataset.c == "m") cv.setMonth(+t.value);
    else if (t.dataset.c == "y") { const v = +t.value; if (v >= 1990 && v <= 2100) cv.setFullYear(v) }
    renderCal();
};
addEventListener("click", () => { if (!$("cp").hidden) toggleCal(false) });
addEventListener("keydown", e => { if (e.key == "Escape" && !$("cp").hidden) { toggleCal(false); $("cb").focus() } });
