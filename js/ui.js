/* Avisos (toast) y ventanas de confirmación */
function note(m, k) { const t = document.createElement("div"); t.className = "t " + (k || ""); t.textContent = m; $("toast").append(t); setTimeout(() => t.remove(), 4200) }
const closeM = () => { $("ov").hidden = true; $("ov").innerHTML = "" };
function ask(title, html, btns) {
    const ov = $("ov");
    ov.innerHTML = '<div class="dlg" role="dialog" aria-modal="true" aria-label="' + esc(title) + '"><h2>' + esc(title) + '</h2><div>' + html + '</div><div class="bt"></div></div>';
    const bt = ov.querySelector(".bt");
    btns.forEach(([t, c, fn]) => { const b = document.createElement("button"); b.textContent = t; b.className = c; b.onclick = () => { closeM(); fn && fn() }; bt.append(b) });
    ov.hidden = false; bt.lastChild.focus();
}
$("ov").onclick = e => { if (e.target == $("ov")) closeM() };
addEventListener("keydown", e => { if (e.key == "Escape" && !$("ov").hidden) closeM() });
