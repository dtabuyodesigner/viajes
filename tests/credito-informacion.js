module.exports = async function verificar(comprobar, abrir, esperar){
  const credito='Autora ficticia <img src=x onerror="alert(1)">\nCC BY-SA 4.0 · https://example.invalid/foto-ficticia';
  async function montar(conCredito=true){
    const viaje={id:'credito-ficticio',nombre:'Viaje ficticio',desde:'2099-01-01',hasta:'2099-01-01',dias:[{t:'Día ficticio',paradas:[]}]};
    if(conCredito)viaje.fotoPortadaCredito=credito;
    const almacen={viajes_propios:JSON.stringify([viaje])};
    const dom=abrir('viaje/index.html',{url:'https://x/viaje/?id=credito-ficticio',almacen,conexion:false});
    await esperar(40);
    dom.window.document.querySelector('nav [data-v="info"]').click();
    await esperar(20);
    return {dom,w:dom.window,d:dom.window.document,almacen};
  }
  let t=await montar();
  const bloque=t.d.querySelector('#v-info details.credito-foto');
  comprobar('Crédito: Información incluye bloque plegable con título claro',bloque?.querySelector('summary')?.textContent==='Crédito de la foto');
  comprobar('Crédito: empieza cerrado y conserva el texto íntegro',!!bloque && !bloque.open && bloque.querySelector('.texto-credito')?.textContent===credito);
  comprobar('Crédito: el marcado importado se muestra como texto sin eventos',!!bloque && !bloque.querySelector('img,script,[onerror]'));
  comprobar('Crédito: no convierte la fuente en enlace sin verificar',!!bloque && !bloque.querySelector('a'));
  if(bloque){
    bloque.querySelector('summary').click();
    comprobar('Crédito: se despliega con el control nativo',bloque.open);
  }
  comprobar('Crédito: consultar Información no altera el dato guardado',JSON.parse(t.almacen.viajes_propios)[0].fotoPortadaCredito===credito);
  comprobar('Crédito: recorrido sin errores de JavaScript',t.dom.errores.length===0);
  t.w.close();t=await montar(false);
  comprobar('Crédito: sin crédito no aparece un bloque vacío',!t.d.querySelector('#v-info .credito-foto'));
  t.w.close();
};
if(require.main===module){
  const fs=require('fs'),path=require('path'),Module=require('module'),f=path.join(__dirname,'probar.js'),s=fs.readFileSync(f,'utf8');
  const m=new Module(f,module);m.filename=f;m.paths=module.paths;m._compile(s.slice(0,s.indexOf('/* ═══ Ejecutar ═══ */'))+'\nmodule.exports={abrir,esperar};',f);
  let n=0,fallos=0;module.exports((x,ok)=>{n++;if(!ok)fallos++;console.log(`${ok?'✓':'✗'} ${x}`)},m.exports.abrir,m.exports.esperar).then(()=>{console.log(`${n} comprobaciones · ${fallos} fallos`);process.exit(fallos?1:0)}).catch(e=>{console.error(e.message);process.exit(1)});
}
