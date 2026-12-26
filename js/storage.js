/* Almacenamiento de registros (localStorage del navegador).
   Para usar una base de datos o una API, reemplaza load, put y del
   (el resto de la aplicación solo llama a estas tres funciones). */
const LS = "optica_vazquez_v1";
function lsAll() { try { return JSON.parse(localStorage.getItem(LS) || "[]") } catch (e) { return [] } }
function persist() {
   try { localStorage.setItem(LS, JSON.stringify(recs)) }
   catch (e) { note("No se pudo guardar en este navegador (almacenamiento bloqueado)", "bad") }
}
async function load() {
   recs = lsAll(); loaded = true;
   $("mode").textContent = "Los registros se guardan en este navegador (localStorage).";
   renderList();
}
async function put(r) {
   const i = recs.findIndex(x => x.id == r.id); i < 0 ? recs.push(r) : recs[i] = r;
   persist(); renderList();
}
async function del(id) {
   recs = recs.filter(x => x.id != id);
   persist(); renderList();
}
