/* Regresiones sin red ni datos reales. Se ejecutan también desde probar.js.
   VIAJES_MUTACION permite comprobar que cada fallo conocido hace saltar la prueba. */
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const assert = require('assert');
const raiz = path.join(__dirname, '..');

async function verificar(comprobar){
  const mutacion = process.env.VIAJES_MUTACION || '';
  const comprueba = (texto, condicion) => comprobar(texto, !!condicion);
  for (const archivo of ['sw.js','crear/sw.js','viaje/sw.js','asturias/sw.js','eslovenia/sw.js']){
    let codigo = fs.readFileSync(path.join(raiz, archivo), 'utf8');
    const cache = codigo.match(/const CACHE = "([^"]+)"/)[1];
    const prefijo = cache.replace(/v\d+$/, '');
    if (mutacion === 'cache'){
      const patron = `k.startsWith(${JSON.stringify(prefijo)}) && `;
      assert(codigo.includes(patron), 'La mutación de caché debe ejecutarse');
      codigo = codigo.replace(patron, '');
    }
    let fin;
    const eliminadas = [];
    const claves = [cache, prefijo+'v0', 'otra-app-v9', 'otra-web-v2'];
    vm.runInNewContext(codigo, {
      self: { addEventListener(tipo,fn){ if (tipo === 'activate') fn({waitUntil(p){fin=p;}}); },
        clients:{claim:async()=>{}} },
      caches: { keys:async()=>claves, delete:async k=>eliminadas.push(k) }
    });
    await fin;
    comprueba(`${archivo}: elimina su versión anterior`, eliminadas.includes(prefijo+'v0'));
    comprueba(`${archivo}: conserva su caché actual y las de otras apps`,
      eliminadas.length === 1 && !eliminadas.includes(cache));
  }
  const html = fs.readFileSync(path.join(raiz,'crear/index.html'),'utf8');
  const bloque = nombre => {
    const inicio = html.indexOf(`document.getElementById("${nombre}").addEventListener`);
    assert(inicio >= 0);
    return html.slice(inicio, html.indexOf('\n});',inicio)+4);
  };
  async function borrar(guardar){
    let src = bloque('eliminar');
    if (mutacion === 'borrar'){
      assert(src.includes('async e => {'), 'La mutación del evento debe ejecutarse');
      src = src.replace('async e => {', 'async () => {');
    }
    let callback, subidas = 0, locales = 0, avisos = 0, error;
    const location = {href:''};
    const elemento = {};
    let boton;
    vm.runInNewContext(src, {
      document:{getElementById:()=>({addEventListener:(_,fn)=>callback=fn})},
      confirm:()=>true, alert:()=>avisos++, guardarTodos:()=>{locales++;return guardar;},
      leerTodos:()=>[{id:'ficticio'}], viaje:{id:'ficticio'},
      trabajando:async (b,t,fn)=>{boton=b;await fn();},
      SYNC:{borrar:async()=>subidas++}, conTope:async p=>p, location
    });
    try { await callback({target:elemento}); } catch(e){error=e.name;}
    return {subidas,locales,avisos,error,navega:!!location.href,botonCorrecto:boton===elemento};
  }
  let r = await borrar(true);
  comprueba('Eliminar: borra local, solicita borrado remoto y vuelve sin error',
    r.locales===1 && r.subidas===1 && !r.error && r.navega && r.botonCorrecto);
  r = await borrar(false);
  comprueba('Eliminar: si no puede guardar el borrado, avisa y conserva la nube',
    r.avisos===1 && r.subidas===0 && !r.error && !r.navega);

  async function importar(guardar){
    let src = bloque('importar');
    if (mutacion === 'importar'){
      const patron = 'if (!guardarTodos(todos))';
      assert(src.includes(patron), 'La mutación del almacenamiento debe ejecutarse');
      src = src.replace(patron, 'if (false)');
    }
    let callback, subidas=0, avisos=0, intentos=0;
    const location={href:''};
    vm.runInNewContext(src, {
      document:{getElementById:()=>({addEventListener:(_,fn)=>callback=fn})},
      prompt:()=>'{ficticio}',extraerJSON:()=>({}),leerMarkdown:()=>null,
      normalizar:()=>({id:'ficticio',nombre:'Prueba ficticia',dias:[{paradas:[{txt:'Parada ficticia'}]}]}),
      alert:()=>avisos++,confirm:()=>true,leerTodos:()=>[],
      guardarTodos:()=>{intentos++;return guardar;},SYNC:{subir:async()=>subidas++},location
    });
    callback();
    return {subidas,avisos,intentos,navega:!!location.href};
  }
  r = await importar(false);
  comprueba('Importar: si no puede guardar, avisa sin subir ni navegar',
    r.intentos===1 && r.avisos===1 && r.subidas===0 && !r.navega);
  r = await importar(true);
  comprueba('Importar: con almacenamiento disponible guarda, sube y abre el viaje',
    r.intentos===1 && r.avisos===0 && r.subidas===1 && r.navega);
}
module.exports = verificar;
if (require.main === module){
  let fallos=0,pruebas=0;
  verificar((texto,ok)=>{pruebas++;console.log(`${ok?'✓':'✗'} ${texto}`);if(!ok)fallos++;})
    .then(()=>{console.log(`${pruebas} comprobaciones · ${fallos} fallos`);process.exitCode=fallos?1:0;})
    .catch(e=>{console.error(e.message);process.exitCode=1;});
}
