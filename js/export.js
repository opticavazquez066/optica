/* Descargas del historial en Excel y PDF */
const dls = {
    save: async ({ filename, data }) => {
        const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([data])); a.download = filename;
        document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    }
};
const allF = S.flatMap(s => s[1]);
const cell = (r, x) => { const v = val(r, x); return x[2] == "chk" ? (v ? "Sí" : "") : x[2] == "date" ? fmt(v) : (x[2] == "money" || x[2] == "calc") ? (v === "" || v == null ? "" : Math.round(Number(v))) : (v ?? "") };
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
/* PDF: una página por paciente, con el mismo formato que la vista previa (Ver) */
function pdf(L, title, name) {
    if (!window.jspdf || !window.jspdf.jsPDF) return note("No se pudo cargar el generador de PDF", "bad");
    const doc = new jspdf.jsPDF({ unit: "pt", format: "letter" });
    const W = doc.internal.pageSize.getWidth(), H = doc.internal.pageSize.getHeight(), M = 48, BOT = H - 60;
    const AC = [27, 95, 217], INK = [13, 42, 92], MUT = [88, 112, 153], LN = [211, 224, 247];
    L.forEach((r, i) => {
        if (i) doc.addPage();
        let y = M + 6;
        doc.setFont("helvetica", "normal"); doc.setFontSize(9); doc.setTextColor(...MUT); doc.text("HISTORIA CLÍNICA", M, y);
        y += 28;
        doc.setFont("times", "bolditalic"); doc.setFontSize(26); doc.setTextColor(...AC);
        const t = doc.splitTextToSize(r.nombre || "Sin nombre", W - 2 * M); doc.text(t, M, y); y += (t.length - 1) * 30 + 12;
        doc.setDrawColor(...LN); doc.setLineWidth(1); doc.line(M, y, W - M, y);
        const det = detalle(r);
        doc.setFont("helvetica", "normal"); doc.setFontSize(10);
        const lw = Math.min(210, Math.max(60, ...det.flatMap(s => s.rows.map(x => doc.getTextWidth(x[0])))) + 18);
        det.forEach(sec => {
            if (y + 60 > BOT) { doc.addPage(); y = M - 6 }
            y += 26; doc.setFont("helvetica", "bold"); doc.setFontSize(10); doc.setTextColor(...AC); doc.text(sec.s, M, y); y += 4;
            sec.rows.forEach(([l, v]) => {
                doc.setFont("helvetica", "normal"); doc.setFontSize(10);
                const ls = doc.splitTextToSize(l, lw - 10), vs = doc.splitTextToSize(String(v), W - 2 * M - lw), n = Math.max(ls.length, vs.length), lh = doc.getLineHeight();
                if (y + 16 + lh * (n - 1) > BOT) { doc.addPage(); y = M - 6 }
                y += 16; doc.setTextColor(...MUT); doc.text(ls, M, y); doc.setTextColor(...INK); doc.text(vs, M + lw, y); y += lh * (n - 1);
            });
        });
    });
    const N = doc.getNumberOfPages(), fecha = fmt(ymd(new Date()));
    for (let p = 1; p <= N; p++) {
        doc.setPage(p); doc.setFont("helvetica", "normal"); doc.setFontSize(8); doc.setTextColor(...MUT);
        doc.text(title + " (" + L.length + (L.length == 1 ? " registro" : " registros") + "), generado el " + fecha, M, H - 32);
        doc.text("Página " + p + " de " + N, W - M, H - 32, { align: "right" });
    }
    out(name + ".pdf", doc.output("arraybuffer"));
}
document.querySelector(".dl").onclick = e => {
    const b = e.target.closest("button"); if (!b || !dls) return;
    const fm = b.dataset.x[0], sc = b.dataset.x[1], L = sc == "f" ? filtered() : filtered.call(null, true);
    if (!L.length) return;
    const nm = (sc == "f" ? "registros-filtrados-" : "historial-completo-") + ymd(new Date());
    fm == "x" ? xlsx(L, nm) : pdf(L, sc == "f" ? "Registros filtrados" : "Historial completo", nm);
};
