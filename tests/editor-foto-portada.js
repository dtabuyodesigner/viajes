module.exports = async function verificar(comprobar, abrir, esperar){
  const foto='data:image/jpeg;base64,/9j/2Q==', dia='data:image/png;base64,iVBORw0KGgo=';
  const inicial={id:'foto-portada-ficticia',nombre:'Portada ficticia',desde:'2099-01-01',hasta:'2099-01-01',dias:[{t:'Día ficticio',foto:dia,paradas:[]}]};
  const almacen={viajes_propios:JSON.stringify([inicial])};
  function montar(){
    const dom=abrir('crear/index.html',{url:'https://x/crear/?id='+inicial.id,almacen});
    dom.window.eval('SYNC.subir=async v=>{window.__enviado=JSON.parse(JSON.stringify(v));return false}; comprimir=async f=>{window.__compresiones=(window.__compresiones||0)+1;return '+JSON.stringify(foto)+';}');
    if(process.env.VIAJES_MUTACION_FOTO_PORTADA==='sin-credito'){
      const campo=dom.window.document.getElementById('foto-portada-credito');
      if(campo)campo.replaceWith(campo.cloneNode(true));
    }
    return {dom,w:dom.window,d:dom.window.document};
  }
  async function cargar(t,tipo='image/jpeg'){
    const input=t.d.getElementById('foto-portada-archivo');
    Object.defineProperty(input,'files',{value:[{type:tipo}],configurable:true});
    input.dispatchEvent(new t.w.Event('change',{bubbles:true}));await esperar(40);
  }
  let t=montar();await esperar(40);
  comprobar('Editor portada: sección y crédito independientes de los días',!!t.d.getElementById('foto-portada-editor') && !!t.d.getElementById('foto-portada-credito'));
  if(!t.d.getElementById('foto-portada-archivo')){t.w.close();return;}
  comprobar('Editor portada: la foto del día no se usa como portada',!t.d.querySelector('#foto-portada-editor img'));
  await cargar(t);
  comprobar('Editor portada: comprime la foto y muestra su vista previa',t.w.__compresiones===1 && t.d.querySelector('#foto-portada-editor img')?.getAttribute('src')===foto);
  comprobar('Editor portada: subir no altera días ni guarda antes de pulsar Guardar',JSON.parse(almacen.viajes_propios)[0]?.fotoPortada===undefined && t.w.eval('viaje.dias[0].foto')===dia);
  const credito=t.d.getElementById('foto-portada-credito');credito.value='Autor ficticio · licencia ficticia';credito.dispatchEvent(new t.w.Event('input',{bubbles:true}));
  comprobar('Editor portada: foto y crédito marcan cambios sin guardar',t.d.getElementById('estado').textContent.includes('sin guardar'));
  t.d.getElementById('guardar').click();await esperar(40);
  const guardado=JSON.parse(almacen.viajes_propios)[0];
  comprobar('Editor portada: guardar conserva foto, crédito y foto del día',guardado.fotoPortada===foto && guardado.fotoPortadaCredito===credito.value && guardado.dias[0].foto===dia);
  comprobar('Editor portada: el viaje enviado lleva los campos de portada',t.w.__enviado?.fotoPortada===foto && t.w.__enviado?.fotoPortadaCredito===credito.value);
  let exportado=null;t.w.navigator.share=async datos=>{exportado=JSON.parse(datos.text)};
  t.d.getElementById('exportar').click();t.d.getElementById('ex-copia').click();await esperar(40);
  comprobar('Editor portada: copia exportable incluye foto y crédito',exportado?.fotoPortada===foto && exportado?.fotoPortadaCredito===credito.value);
  t.w.close();t=montar();await esperar(40);
  comprobar('Editor portada: reapertura conserva vista previa y crédito',t.d.querySelector('#foto-portada-editor img')?.getAttribute('src')===foto && t.d.getElementById('foto-portada-credito').value===guardado.fotoPortadaCredito);
  await cargar(t,'text/plain');
  comprobar('Editor portada: archivo no admitido conserva la foto y explica el error',t.w.__compresiones===undefined && /JPEG|PNG|WebP/.test(t.d.getElementById('error-foto-portada').textContent) && t.w.eval('viaje.fotoPortada')===foto);
  t.d.getElementById('quitar-foto-portada').click();
  comprobar('Editor portada: quitar solo retira portada y crédito, conserva días',!t.d.querySelector('#foto-portada-editor img') && t.w.eval('!viaje.fotoPortada && !viaje.fotoPortadaCredito && viaje.dias[0].foto')===dia);
  comprobar('Editor portada: quitar marca cambios sin guardar',t.d.getElementById('estado').textContent.includes('sin guardar'));
  comprobar('Editor portada: recorrido sin errores de JavaScript',t.dom.errores.length===0);
  t.w.close();
};
if(require.main===module){
  const fs=require('fs'),path=require('path'),Module=require('module'),f=path.join(__dirname,'probar.js'),s=fs.readFileSync(f,'utf8');
  const m=new Module(f,module);m.filename=f;m.paths=module.paths;m._compile(s.slice(0,s.indexOf('/* ═══ Ejecutar ═══ */'))+'\nmodule.exports={abrir,esperar};',f);
  let n=0,fallos=0;module.exports((x,ok)=>{n++;if(!ok)fallos++;console.log(`${ok?'✓':'✗'} ${x}`)},m.exports.abrir,m.exports.esperar).then(()=>{console.log(`${n} comprobaciones · ${fallos} fallos`);process.exit(fallos?1:0)}).catch(e=>{console.error(e.message);process.exit(1)});
}
