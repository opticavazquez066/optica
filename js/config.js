/* Configuración: campos del formulario (secciones y campos) y nombres de los meses.
   Para agregar o quitar un campo, edita la lista S.
   Formato de cada campo: [clave, etiqueta, tipo, ancho, ojo, etiqueta corta]
   tipo: text (por defecto), tel, date, number, money (precio en pesos enteros), calc (total automático) o chk (casilla). ancho "w" = fila completa.
   etiqueta corta (opcional): texto que se ve en el formulario (por ejemplo "$"); la etiqueta completa se usa en el detalle, el Excel y el PDF.
   ojo (opcional): "I" = columna del ojo izquierdo, "D" = columna del ojo derecho.
   Si una sección tiene campos con ojo, se muestra en dos columnas (O.I. a la izquierda, O.D. a la derecha)
   y los campos sin ojo (A.O.) aparecen debajo, en "Ambos ojos". */
const S = [
   ["Datos del paciente", [["nombre", "Nombre", "text", "w"], ["telefono", "Teléfono", "tel"], ["fecha", "Fecha", "date"], ["edad", "Edad", "number"]]],
   ["Molestias", [["lagrimeo", "Lagrimeo", "chk"], ["ardor", "Ardor", "chk"], ["comezon", "Comezón", "chk"], ["legana", "Legaña", "chk"], ["luzSolar", "Molestia a la luz solar", "chk"], ["luzArt", "Luz artificial o dispositivos", "chk"]]],
   ["Uso previo", [["anteojos", "Ha usado anteojos", "chk"], ["lc", "Ha usado lente de contacto", "chk"], ["tipoLC", "Tipo de L/C"], ["lectura", "Tiempo de lectura"], ["conLentes", "Con lentes"], ["sinLentes", "Sin lentes"], ["rxAnterior", "RX anterior"]]],
   ["Agudeza visual", [["ccOI", "Lejos C.C. O.I.", "text", "", "I"], ["ccOD", "Lejos C.C. O.D.", "text", "", "D"], ["ccAO", "Lejos C.C. A.O."], ["scOI", "Lejos S.C. O.I.", "text", "", "I"], ["scOD", "Lejos S.C. O.D.", "text", "", "D"], ["scAO", "Lejos S.C. A.O."], ["estOI", "Estenopeico O.I.", "text", "", "I"], ["estOD", "Estenopeico O.D.", "text", "", "D"]]],
   ["ADD", [["add", "ADD"]]],
   ["Evaluación", [["ampOI", "Amplitud de acomodación O.I.", "text", "", "I"], ["ampOD", "Amplitud de acomodación O.D.", "text", "", "D"], ["ampAO", "Amplitud de acomodación A.O."], ["covOI", "Cover test O.I.", "text", "", "I"], ["covOD", "Cover test O.D.", "text", "", "D"], ["colOI", "Visión de colores O.I.", "text", "", "I"], ["colOD", "Visión de colores O.D.", "text", "", "D"]]],
   ["Graduación", [["gaOI", "Anterior O.I.", "text", "", "I"], ["gaOD", "Anterior O.D.", "text", "", "D"], ["gnOI", "Nueva O.I.", "text", "", "I"], ["gnOD", "Nueva O.D.", "text", "", "D"], ["dip", "D.I.P."]]],
   ["Graduación en lente de contacto", [["loiCB", "C.B. O.I.", "text", "", "I"], ["lodCB", "C.B. O.D.", "text", "", "D"], ["loiDiam", "Diám. O.I.", "text", "", "I"], ["lodDiam", "Diám. O.D.", "text", "", "D"], ["loiRx", "RX O.I.", "text", "", "I"], ["lodRx", "RX O.D.", "text", "", "D"], ["tipoLente", "Tipo de lente", "text", "w"]]],
   ["Presupuesto", [["total", "Presupuesto $", "money", "w", "", "$"], ["armazonModelo", "Armazón modelo"], ["armazon", "Armazón $", "money", "", "", "$"], ["materialTratDesc", "Tipo de material y tratamientos"], ["materialTrat", "Material y tratamientos $", "money", "", "", "$"], ["antirreflejanteDesc", "Antirreflejante"], ["antirreflejante", "Antirreflejante $", "money", "", "", "$"]]],
   ["Anticipo", [["saldo", "Saldo $", "money"]]],
   ["Total", [["granTotal", "Total $", "calc", "w", "", "$"]]]
];
const MES = ["Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio", "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"];
/* Total automático (campo calc): suma los precios de SUMAR y descuenta los de RESTAR */
const SUMAR = ["Presupuesto"];
const RESTAR = ["Anticipo"];
