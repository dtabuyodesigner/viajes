module.exports = async function verificar(comprobar, abrir, esperar){
  const foto = 'data:image/png;base64,iVBORw0KGgo=';
  const viajeros = [
    {id:'asturias',nombre:'Copia de la app fija',dias:[{paradas:[]}]},
    {id:'furgo-ficticia',nombre:'Asturias en furgo ficticia',desde:'2099-01-01',hasta:'2099-01-02',fotoPortada:foto,fotoPortadaCredito:'Autor ficticio <img onerror="alert(1)">',dias:[{paradas:[]}]},
    {id:'foto-invalida',nombre:'Foto ficticia inválida',fotoPortada:'data:image/png;base64,abc" onerror="alert(1)',dias:[{paradas:[]}]},
    {id:'solo-foto-dia',nombre:'Foto solo del día',dias:[{foto,paradas:[]}]}
  ];
  async function montar(almacen={viajes_propios:JSON.stringify(viajeros)}, falla=false){
    const dom=abrir('index.html',{url:'https://x/',almacen});
    await esperar(70);
    if(process.env.VIAJES_MUTACION_FIJAS==='foto-sin-validar'){
      dom.window.eval('fotoDePortada = v => v.fotoPortada || ""; TODOS = VIAJES.concat(propios()); pintaLista();');
    }
    if(process.env.VIAJES_MUTACION_FIJAS==='ignorar-ocultas'){
      dom.window.eval('fijasOcultas = () => new Set();');
    }
    dom.window.eval('SYNC.borrar = async () => { window.__borradoFijo = true; return true; }');
    if(falla){
      const original=dom.window.localStorage.setItem;
      dom.window.localStorage.setItem=(k,v)=>{
        if(k==='viajes_fijos_ocultos')throw Error('Cuota ficticia agotada');
        original(k,v);
      };
    }
    return {dom,w:dom.window,d:dom.window.document,almacen};
  }
  let t=await montar();
  comprobar('Fijas: Asturias occidental sale de portada por defecto',!t.d.querySelector('a[href="asturias/"]'));
  comprobar('Fijas: se conserva su ID para deduplicar la app original',t.w.eval('VIAJES.some(v=>v.id==="asturias")') && !t.d.querySelector('a[href="viaje/?id=asturias"]'));
  comprobar('Fijas: Asturias en furgo propia conserva su ficha',!!t.d.querySelector('a[href="viaje/?id=furgo-ficticia"]'));
  comprobar('Fotos: la foto de portada independiente se usa en la tarjeta',t.d.querySelector('a[href="viaje/?id=furgo-ficticia"] img')?.getAttribute('src')===foto);
  comprobar('Fotos: una fuente manipulada no entra como imagen',!t.d.querySelector('a[href="viaje/?id=foto-invalida"] img') && !t.d.querySelector('[onerror]'));
  comprobar('Fotos: una foto del día no se convierte en portada',!t.d.querySelector('a[href="viaje/?id=solo-foto-dia"] img'));
  comprobar('Fotos: la tarjeta conserva foto y oculta el crédito largo',!!t.d.querySelector('a[href="viaje/?id=furgo-ficticia"] img') && !t.d.querySelector('a[href="viaje/?id=furgo-ficticia"]').textContent.includes('Autor ficticio') && !t.d.querySelector('[onerror]'));
  t.d.getElementById('ver-pasados').click();
  let quitar=t.d.querySelector('[data-quitar="eslovenia"]');
  comprobar('Fijas: ofrecen quitar fuera del enlace',!!quitar && !quitar.closest('a'));
  if(quitar){
    const antes=t.almacen.viajes_propios;
    quitar.click();
    const dialogo=t.d.getElementById('confirmar-borrado');
    comprobar('Fijas: confirmación con nombre y alcance de este navegador',!dialogo.hidden && dialogo.textContent.includes('Eslovenia y Venecia') && dialogo.textContent.includes('este navegador'));
    comprobar('Fijas: abrir confirmación no guarda ni llama nube',!t.almacen.viajes_fijos_ocultos && !t.w.__borradoFijo);
    t.d.getElementById('cancelar-borrado').click();
    comprobar('Fijas: cancelar conserva la tarjeta',dialogo.hidden && !!t.d.querySelector('a[href="eslovenia/"]'));
    quitar=t.d.querySelector('[data-quitar="eslovenia"]');quitar.click();
    t.d.getElementById('aceptar-borrado').click();await esperar(40);
    comprobar('Fijas: confirmar oculta la tarjeta y persiste su ID',!t.d.querySelector('a[href="eslovenia/"]') && JSON.parse(t.almacen.viajes_fijos_ocultos||'[]').includes('eslovenia'));
    comprobar('Fijas: quitar no cambia viajes propios ni llama nube',t.almacen.viajes_propios===antes && !t.w.__borradoFijo);
    comprobar('Fijas: el resultado explica el alcance local',/este navegador/.test(t.d.getElementById('aviso-portada').textContent));
    const almacen=t.almacen;t.w.close();t=await montar(almacen);
    t.d.getElementById('ver-pasados').click();
    comprobar('Fijas: no reaparece al reabrir la portada',!t.d.querySelector('a[href="eslovenia/"]'));
  }
  t.w.close();t=await montar(undefined,true);t.d.getElementById('ver-pasados').click();
  quitar=t.d.querySelector('[data-quitar="eslovenia"]');
  if(quitar){
    quitar.click();t.d.getElementById('aceptar-borrado').click();await esperar(40);
    comprobar('Fijas: fallo local conserva la tarjeta y explica el motivo',!!t.d.querySelector('a[href="eslovenia/"]') && /Cuota ficticia agotada/.test(t.d.getElementById('error-borrado').textContent));
    comprobar('Fijas: fallo local tampoco llama nube',!t.w.__borradoFijo);
  }
  comprobar('Fijas: recorrido sin errores de JavaScript',t.dom.errores.length===0);
  t.w.close();
};
if(require.main===module){
  const fs=require('fs'),path=require('path'),Module=require('module'),f=path.join(__dirname,'probar.js'),s=fs.readFileSync(f,'utf8');
  const m=new Module(f,module);m.filename=f;m.paths=module.paths;m._compile(s.slice(0,s.indexOf('/* ═══ Ejecutar ═══ */'))+'\nmodule.exports={abrir,esperar};',f);
  let n=0,fallos=0;module.exports((x,ok)=>{n++;if(!ok)fallos++;console.log(`${ok?'✓':'✗'} ${x}`)},m.exports.abrir,m.exports.esperar).then(()=>{console.log(`${n} comprobaciones · ${fallos} fallos`);process.exit(fallos?1:0)}).catch(e=>{console.error(e.message);process.exit(1)});
}
