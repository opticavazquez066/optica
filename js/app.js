/* Navegación entre vistas e inicio de la aplicación */
function show(v) {
    $("vH").hidden = v != "H"; $("vF").hidden = v != "N";
    $("tH").classList.toggle("on", v == "H"); $("tN").classList.toggle("on", v == "N");
}
$("tH").onclick = () => show("H");
$("tN").onclick = () => openForm(null);
load();
