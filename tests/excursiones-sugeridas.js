module.exports = async function verificar(comprobar, abrir, esperar){
  const texto='Opción de ejemplo <img src=x onerror="alert(1)">\nRecorrido ficticio, 2 horas.\nSolo con sendero despejado.\n\nAlternativa tranquila\nPaseo de ejemplo sin fecha asignada.';
  const viaje={id:'excursiones-ficticias',nombre:'Viaje de prueba',desde:'2099-01-01',hasta:'2099-01-02',salida:'',dias:[{t:'Día intacto',hotel:'Hotel ficticio',paradas:[{h:'17:00',txt:'Llegada de ejemplo'}]}],reservas:{vuelos:[],coche:{},telefonos:[]},excursionesSugeridas:texto};
  const almacen={viajes_propios:JSON.stringify([viaje])};
  let dom=abrir('crear/index.html',{url:'https://x/crear/?id=excursiones-ficticias',almacen,conexion:false});
  await esperar(40);
  let d=dom.window.document;
  const campo=d.getElementById('excursiones-sugeridas');
  comprobar('Excursiones: el editor recupera el texto guardado',campo?.value===texto);
  const editado=texto+'\nSin reserva realizada.';
  campo.value=editado;campo.dispatchEvent(new dom.window.Event('input',{bubbles:true}));
  d.getElementById('guardar').click();await esperar(40);
  const guardado=JSON.parse(almacen.viajes_propios);
  comprobar('Excursiones: edita el mismo viaje sin duplicarlo',guardado.length===1 && guardado[0].id===viaje.id);
  comprobar('Excursiones: guardar sin red conserva la edición',guardado[0].excursionesSugeridas===editado);
  comprobar('Excursiones: no modifica los días ni sus alojamientos',JSON.stringify(guardado[0].dias)===JSON.stringify(viaje.dias));
  comprobar('Excursiones: el editor no produce errores',dom.errores.length===0);
  dom.window.close();
  dom=abrir('viaje/index.html',{url:'https://x/viaje/?id=excursiones-ficticias',almacen,conexion:false});
  await esperar(40);d=dom.window.document;d.querySelector('[data-v="info"]').click();
  const fichas=d.querySelectorAll('#v-info .excursion-sugerida');
  comprobar('Excursiones: reapertura sin red muestra las dos opciones',fichas.length===2);
  comprobar('Excursiones: son plegables y empiezan cerradas',fichas.length===2 && [...fichas].every(f=>!f.open));
  comprobar('Excursiones: el título importado se trata como texto',fichas[0]?.querySelector('summary')?.textContent==='Opción de ejemplo <img src=x onerror="alert(1)">' && !d.querySelector('#v-info img, #v-info [onerror]'));
  if(fichas[0])fichas[0].querySelector('summary').click();
  comprobar('Excursiones: abrir una opción conserva el detalle editado',fichas[0]?.open && fichas[1]?.textContent.includes('Sin reserva realizada.'));
  comprobar('Excursiones: el visor aclara que no tienen día asignado',d.getElementById('v-info').textContent.includes('sin día asignado'));
  comprobar('Excursiones: consultar no altera el itinerario guardado',JSON.stringify(JSON.parse(almacen.viajes_propios)[0].dias)===JSON.stringify(viaje.dias));
  comprobar('Excursiones: visor sin errores',dom.errores.length===0);dom.window.close();
  delete viaje.excursionesSugeridas;almacen.viajes_propios=JSON.stringify([viaje]);
  dom=abrir('viaje/index.html',{url:'https://x/viaje/?id=excursiones-ficticias',almacen,conexion:false});await esperar(40);
  dom.window.document.querySelector('[data-v="info"]').click();
  comprobar('Excursiones: un viaje anterior no muestra un apartado vacío',!dom.window.document.getElementById('titulo-excursiones'));dom.window.close();
};
if(require.main===module){
  const fs=require('fs'),path=require('path'),Module=require('module'),f=path.join(__dirname,'probar.js'),s=fs.readFileSync(f,'utf8');
  const m=new Module(f,module);m.filename=f;m.paths=module.paths;m._compile(s.slice(0,s.indexOf('/* ═══ Ejecutar ═══ */'))+'\nmodule.exports={abrir,esperar};',f);
  let n=0,fallos=0;module.exports((x,ok)=>{n++;if(!ok)fallos++;console.log(`${ok?'✓':'✗'} ${x}`)},m.exports.abrir,m.exports.esperar).then(()=>{console.log(`${n} comprobaciones · ${fallos} fallos`);process.exit(fallos?1:0)}).catch(e=>{console.error(e.message);process.exit(1)});
}
