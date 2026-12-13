/* Configuración: campos del formulario (secciones y campos) y nombres de los meses.
   Para agregar o quitar un campo, edita la lista S.
   Formato de cada campo: [clave, etiqueta, tipo, ancho]
   tipo: text (por defecto), tel, date, number o chk (casilla). ancho "w" = fila completa. */
const S=[
["Datos del paciente",[["nombre","Nombre","text","w"],["telefono","Teléfono","tel"],["fecha","Fecha","date"],["edad","Edad","number"]]],
["Molestias",[["lagrimeo","Lagrimeo","chk"],["ardor","Ardor","chk"],["comezon","Comezón","chk"],["legana","Legaña","chk"],["luzSolar","Molestia a la luz solar","chk"],["luzArt","Luz artificial o dispositivos","chk"]]],
["Uso previo",[["anteojos","Ha usado anteojos","chk"],["lc","Ha usado lente de contacto","chk"],["tipoLC","Tipo de L/C"],["lectura","Tiempo de lectura"]]],
["Agudeza visual",[["ccOD","Lejos C.C. O.D."],["ccOI","Lejos C.C. O.I."],["ccAO","Lejos C.C. A.O."],["scOD","Lejos S.C. O.D."],["scOI","Lejos S.C. O.I."],["scAO","Lejos S.C. A.O."],["estOD","Estenopeico O.D."],["estOI","Estenopeico O.I."]]],
["Evaluación",[["ampOD","Amplitud de acomodación O.D."],["ampOI","Amplitud de acomodación O.I."],["ampAO","Amplitud de acomodación A.O."],["covOD","Cover test O.D."],["covOI","Cover test O.I."],["colOD","Visión de colores O.D."],["colOI","Visión de colores O.I."]]],
["Graduación",[["gaOD","Anterior O.D."],["gaOI","Anterior O.I."],["gnOD","Nueva O.D."],["gnOI","Nueva O.I."],["dip","D.I.P."],["add","ADD."]]],
["Graduación en lente de contacto",[["lodCB","O.D. C.B."],["lodDiam","O.D. Diám."],["lodRx","O.D. RX"],["loiCB","O.I. C.B."],["loiDiam","O.I. Diám."],["loiRx","O.I. RX"],["tipoLente","Tipo de lente","text","w"]]]
];
const MES=["Enero","Febrero","Marzo","Abril","Mayo","Junio","Julio","Agosto","Septiembre","Octubre","Noviembre","Diciembre"];
