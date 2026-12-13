/* Formulario de historia clínica: crear y editar registros */
function fld([k,l,t,w],v){
 if(t=="chk")return '<label class="ck"><input type="checkbox" name="'+k+'"'+(v?" checked":"")+'>'+l+'</label>';
 return '<label'+(w?' class="w"':"")+'>'+l+'<input name="'+k+'" type="'+(t||"text")+'" value="'+esc(v)+'"'+(t=="number"?' min="0" max="120"':"")+'></label>';
}
function openForm(r){
 edId=r?r.id:null;r=r||{fecha:ymd(new Date())};
 $("ttl").textContent=edId?"Editar registro":"Nuevo registro";
 $("flds").innerHTML=S.map(([h,fs])=>"<fieldset><legend>"+h+'</legend><div class="g">'+fs.map(x=>fld(x,r[x[0]])).join("")+"</div></fieldset>").join("");
 show("N");scrollTo(0,0);
}
function collect(){
 const o={};S.forEach(([,fs])=>fs.forEach(([k,,t])=>{const e=$("frm").elements[k];o[k]=t=="chk"?e.checked:e.value.trim()}));return o;
}
async function save(d,isEdit){
 try{await put({...d,id:edId||uid()});note(isEdit?"Registro modificado correctamente":"Registro guardado correctamente","ok");show("H")}
 catch(e){note("No se pudo guardar. Intenta de nuevo","bad")}
}
$("frm").onsubmit=e=>{
 e.preventDefault();const d=collect();
 if(!d.nombre){note("Escribe el nombre del paciente","bad");$("frm").elements.nombre.focus();return}
 if(edId)ask("Confirmar modificación","<p>Se modificará el registro de <b>"+esc(d.nombre)+"</b>. ¿Deseas guardar los cambios?</p>",[["Cancelar","ghost"],["Sí, guardar cambios","pri",()=>{note("Guardando modificación…","warn");save(d,true)}]]);
 else save(d,false);
};
$("cn").onclick=()=>show("H");
