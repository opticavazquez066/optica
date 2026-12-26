/* Descargas del historial en Excel y PDF */
const dls = {
    save: async ({ filename, data }) => {
        const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([data])); a.download = filename;
        document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    }
};
const allF = S.flatMap(s => s[1]);
const cell = (r, x) => x[2] == "chk" ? (r[x[0]] ? "Sí" : "") : x[2] == "date" ? fmt(r[x[0]]) : x[2] == "money" ? (r[x[0]] === "" || r[x[0]] == null ? "" : Math.round(Number(r[x[0]]))) : (r[x[0]] ?? "");
async function out(name, data) {
    try { await dls.save({ filename: name, data }); note("Archivo listo: " + name, "ok") }
    catch (e) { if (e && e.code == "declined") return; note(e && e.code == "host_unavailable" ? "Este dispositivo no permite guardar archivos. Abre la página en un navegador" : "No se pudo descargar el archivo", "bad") }
}
function xlsx(L, name) {
    if (!window.XLSX) return note("No se pudo cargar el generador de Excel", "bad");
    const ws = XLSX.utils.aoa_to_sheet([allF.map(x => x[1]), ...L.map(r => allF.map(x => cell(r, x)))]);
    ws["!cols"] = allF.map(x => ({ wch: Math.max(10, x[1].length + 2) }));
    const wb = XLSX.utils.book_new(); XLSX.utils.book_append_sheet(wb, ws, "Registros");
    out(name + ".xlsx", XLSX.write(wb, { bookType: "xlsx", type: "array" }));
}
function pdf(L, title, name) {
    if (!window.jspdf || !window.jspdf.jsPDF) return note("No se pudo cargar el generador de PDF", "bad");
    const doc = new jspdf.jsPDF({ unit: "pt", format: "letter" });
    doc.setFontSize(16); doc.text("Historia clínica", 40, 44);
    doc.setFontSize(10); doc.text(title + ", " + L.length + " registros, generado el " + fmt(ymd(new Date())), 40, 60);
    let y = 76;
    L.forEach(r => {
        const body = S.slice(1).map(([s, fs]) => {
            const t = fs.map(x => x[2] == "chk" ? (r[x[0]] ? x[1] : "") : (r[x[0]] ? x[1] + ": " + fval(x, r[x[0]]) : "")).filter(Boolean).join("    ");
            return t ? [s, t] : null
        }).filter(Boolean);
        const head = [[{ content: (r.nombre || "Sin nombre") + "    Tel: " + (r.telefono || "-") + "    Edad: " + (r.edad || "-") + "    Fecha: " + (fmt(r.fecha) || "-"), colSpan: 2 }]];
        doc.autoTable({ startY: y, head, body, theme: "grid", styles: { fontSize: 8.5, cellPadding: 4 }, headStyles: { fillColor: [27, 95, 217] }, columnStyles: { 0: { cellWidth: 120, fontStyle: "bold" } }, margin: { left: 40, right: 40 }, rowPageBreak: "avoid" });
        y = doc.lastAutoTable.finalY + 14;
    });
    out(name + ".pdf", doc.output("arraybuffer"));
}
document.querySelector(".dl").onclick = e => {
    const b = e.target.closest("button"); if (!b || !dls) return;
    const fm = b.dataset.x[0], sc = b.dataset.x[1], L = sc == "f" ? filtered() : filtered.call(null, true);
    if (!L.length) return;
    const nm = (sc == "f" ? "registros-filtrados-" : "historial-completo-") + ymd(new Date());
    fm == "x" ? xlsx(L, nm) : pdf(L, sc == "f" ? "Registros filtrados" : "Historial completo", nm);
};
