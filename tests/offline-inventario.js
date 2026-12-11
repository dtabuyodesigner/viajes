/* Disponibilidad sin red: el código guardado y el viaje son evidencias distintas. */
async function verificar(comprobar, abrir, esperar, cachesDeMentira, todas){
  const viaje = {id:'ficticio',nombre:'Itinerario ficticio',dias:[{t:'Día ficticio',hotel:'Alojamiento ficticio',paradas:[{h:'17:00',txt:'Llegada ficticia'}]}]};
  const nuevo = async (almacen={},query='') => {
    const dom=abrir('index.html',{url:'https://x/'+query,almacen});
    const w=dom.window;
    w.caches=cachesDeMentira(todas).api;
    w.navigator.serviceWorker={getRegistration:async()=>({}),addEventListener(){},controller:{}};
    if(process.env.VIAJES_MUTACION_OFFLINE==='datos') w.inventarioLocalDeViajes=()=>({viajes:[{id:'inventado',nombre:'Dato inexistente',dias:1}],incompletos:[]});
    if(process.env.VIAJES_MUTACION_OFFLINE==='dependencias') w.listoSinCobertura=async()=>({listo:true,faltan:[],apps:{'generico-':true,'editor-':true}});
    await esperar(50);
    return dom;
  };
  let dom=await nuevo(),w=dom.window;
  let e=await w.comoEstaTodo();
  comprobar('Sin red: una app cacheada no inventa viajes descargados', e.local && e.local.viajes.length===0);
  comprobar('Sin red: HTML sin datos no se anuncia como viaje listo', !w.detalleEstado(e).includes('Listos para leer:') && /No hay viajes propios descargados/.test(w.detalleEstado(e)));
  dom.window.close();

  dom=await nuevo({viajes_propios:JSON.stringify([viaje])});w=dom.window;e=await w.comoEstaTodo();
  comprobar('Sin red: se lee el itinerario real del almacén', e.local?.viajes.length===1 && e.local.viajes[0].nombre===viaje.nombre && e.local.viajes[0].dias===1);
  comprobar('Sin red: visor y datos guardados permiten afirmar lectura local', w.detalleEstado(e).includes('Listos para leer:'));
  comprobar('Sin red: fotos y documentos no se dan por descargados completos', /No se ha comprobado que estén todos/.test(w.detalleEstado(e)));
  comprobar('Sin red: los mapas se distinguen de los itinerarios', /no descarga mapas de zona/.test(w.detalleEstado(e)));
  const incompleto={...todas,'generico-v9':['https://x/viaje/index.html','https://x/sync.js']};
  w.caches=cachesDeMentira(incompleto).api;e=await w.comoEstaTodo();
  comprobar('Sin red: HTML presente sin motor no es un visor preparado', e.offline?.apps?.['generico-']===false && !w.detalleEstado(e).includes('Listos para leer:'));
  const sinDatos={...todas,'asturias26-v14':todas['asturias26-v14'].filter(a=>!a.endsWith('/datos.js'))};
  w.caches=cachesDeMentira(sinDatos).api;e=await w.comoEstaTodo();
  comprobar('Sin red: un viaje incorporado necesita su archivo de datos', e.offline?.faltan.includes('Asturias'));
  w.localStorage.getItem=()=>{throw Error('Lectura denegada')};
  comprobar('Sin red: un almacén inaccesible se distingue de vacío', w.inventarioLocalDeViajes()===null);
  dom.window.close();

  for(const valor of ['{no JSON}', '{}',JSON.stringify([{id:'incompleto',nombre:'Incompleto ficticio',dias:[]}])]){
    dom=await nuevo({viajes_propios:valor});w=dom.window;e=await w.comoEstaTodo();
    comprobar('Sin red: contenido corrupto o incompleto no se anuncia listo', !w.detalleEstado(e).includes('Listos para leer:'));
    dom.window.close();
  }
  dom=await nuevo({viajes_propios:JSON.stringify([viaje])},'?id=ausente');w=dom.window;e=await w.comoEstaTodo();
  comprobar('Sin red: otro viaje guardado no acredita el ID solicitado', !w.detalleEstado(e).includes('Listos para leer:'));
  dom.window.close();
  dom=await nuevo({viajes_propios:JSON.stringify([viaje,{id:'antiguo-incompleto',nombre:'Borrador ficticio',dias:[]}])},'?id=ficticio');w=dom.window;e=await w.comoEstaTodo();
  comprobar('Sin red: otros borradores incompletos no bloquean el viaje actual válido', w.detalleEstado(e).includes('Este viaje listo para leer:') && !w.detalleEstado(e).includes('Listos para leer:'));
  dom.window.close();
}
module.exports=verificar;
if(require.main===module){
  const fs=require('fs'),path=require('path'),Module=require('module');
  const archivo=path.join(__dirname,'probar.js'),s=fs.readFileSync(archivo,'utf8');
  const m=new Module(archivo,module);m.filename=archivo;m.paths=module.paths;
  m._compile(s.slice(0,s.indexOf('/* ═══ Ejecutar ═══ */'))+'\nmodule.exports={abrir,esperar,cachesDeMentira,TODAS_GUARDADAS};',archivo);
  const h=m.exports;let fallos=0,n=0;
  verificar((texto,ok)=>{n++;if(!ok)fallos++;console.log(`${ok?'✓':'✗'} ${texto}`)},h.abrir,h.esperar,h.cachesDeMentira,h.TODAS_GUARDADAS)
    .then(()=>{console.log(`${n} comprobaciones · ${fallos} fallos`);process.exit(fallos?1:0)})
    .catch(e=>{console.error(e.message);process.exit(1)});
}
