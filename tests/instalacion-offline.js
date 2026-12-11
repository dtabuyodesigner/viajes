module.exports=async function verificar(comprobar,abrir,esperar){
 const viaje={id:'ficticio-preparado',nombre:'Viaje ficticio',dias:[{paradas:[]}]};
 async function montar(modo='bien',datos=[viaje]){
  const almacen={viajes_propios:JSON.stringify(datos)};
  const dom=abrir('index.html',{url:'https://x/viajes/index.html',almacen});await esperar(40);
  const w=dom.window,llamadas=[];
  w.MessageChannel=class {constructor(){this.port1={close(){}};this.port2={receptor:this.port1};}};
  const prefijos=['portada-v99','generico-v99','editor-v99'];
  const sw={controller:{scriptURL:'https://x/viajes/sw.js'},addEventListener(){},async register(url,op){
   llamadas.push({url,op});const prefijo=prefijos[llamadas.length-1];
   const active={state:modo==='redundante'?'redundant':'activated',postMessage(m,ports){
    const r={cache:modo==='ajena'?'ajena-v99':prefijo,faltan:modo==='incompleta'?['index.html']:[]};
    ports[0].receptor.onmessage({data:r});},addEventListener(){},removeEventListener(){}};
   return {active,addEventListener(){},removeEventListener(){}};
  }};
  w.navigator.serviceWorker=sw;
  return {dom,w,almacen,llamadas};
 }
 let t=await montar();
 comprobar('Preparación: existe el recorrido explícito en el móvil',typeof t.w.preparaArranqueLocal==='function' && !!t.w.document.getElementById('btn-preparar-offline'));
 if(typeof t.w.preparaArranqueLocal!=='function'){t.w.close();return;}
 const antes=t.almacen.viajes_propios;let r=await t.w.preparaArranqueLocal();
 comprobar('Preparación: verifica portada, visor y editor mediante respuesta del SW',r.ok && r.apps.length===3 && t.llamadas.length===3);
 comprobar('Preparación: usa URL y alcance del propio sitio',t.llamadas.every(x=>x.url.startsWith('https://x/viajes/') && x.op.scope.startsWith('https://x/viajes/')));
 comprobar('Preparación: informa viaje descargado y controlador de esta ventana',r.viajes?.[0]?.id===viaje.id && r.controlada===true);
 comprobar('Preparación: no modifica los itinerarios ni inicia sesión',t.almacen.viajes_propios===antes && !t.almacen.viajes_pendientes);
 t.w.close();
 for(const modo of ['incompleta','ajena','redundante']){
  t=await montar(modo);r=await t.w.preparaArranqueLocal();
  comprobar(`Preparación: no declara listo un SW ${modo}`,!r.ok && !!r.txt);t.w.close();
 }
 t=await montar('bien',[]);r=await t.w.preparaArranqueLocal();
 comprobar('Preparación: una app instalada sin viajes no inventa una descarga',!r.ok && /viajes propios/.test(r.txt));t.w.close();
 t=await montar();t.w.navigator.serviceWorker.controller=null;r=await t.w.preparaArranqueLocal();
 comprobar('Preparación: copia sin controlador activo no acredita arranque',!r.ok && /controlador/.test(r.txt));t.w.close();
 t=await montar();t.w.navigator.serviceWorker=undefined;r=await t.w.preparaArranqueLocal();
 comprobar('Preparación: API ausente explica el bloqueo',!r.ok && /instalación local/.test(r.txt));t.w.close();
};
if(require.main===module){const fs=require('fs'),path=require('path'),Module=require('module'),f=path.join(__dirname,'probar.js'),s=fs.readFileSync(f,'utf8'),m=new Module(f,module);m.filename=f;m.paths=module.paths;m._compile(s.slice(0,s.indexOf('/* ═══ Ejecutar ═══ */'))+'\nmodule.exports={abrir,esperar};',f);let n=0,fal=0;module.exports((s,ok)=>{n++;if(!ok)fal++;console.log(`${ok?'✓':'✗'} ${s}`)},m.exports.abrir,m.exports.esperar).then(()=>{console.log(`${n} comprobaciones · ${fal} fallos`);process.exit(fal?1:0)}).catch(e=>{console.error(e);process.exit(1)});}
