module.exports=async function verificar(comprobar,abrir,esperar){
 const viaje={id:'ficticio-portada',nombre:'Viaje ficticio «uno»',desde:'2099-01-01',hasta:'2099-01-02',dias:[{t:'Día ficticio',paradas:[]}]};
 async function montar(guardar=true){
  const almacen={viajes_propios:JSON.stringify([viaje])};
  const dom=abrir('index.html',{url:'https://x/',almacen});await esperar(80);
  let llamadas=0;
  dom.window.eval('SYNC.borrar = async id => { window.__borrado = id; return true; }');
  if(process.env.VIAJES_MUTACION_PORTADA==='sinconfirmar'){
    const pedir=dom.window.pideBorrarPropio;
    if(pedir) dom.window.pideBorrarPropio=(id,b)=>{pedir(id,b);dom.window.document.getElementById('aceptar-borrado').click();};
  }
  const original=dom.window.localStorage.setItem;
  dom.window.localStorage.setItem=(k,v)=>{if(k==='viajes_propios'){llamadas++;if(!guardar)throw Error('Cuota ficticia agotada');}original(k,v)};
  return {dom,w:dom.window,d:dom.window.document,almacen,escrituras:()=>llamadas};
 }
 let t=await montar();
 t.w.eval('SYNC.estado = async () => ({ok:false,login:true,txt:"Sin sesión"})');
 await t.w.pintaEstado(); t.d.getElementById('nube').click();
 const acceso=t.d.getElementById('est-accion');
 comprobar('Portada: acceso de cuenta con aspecto de acción principal',acceso?.classList.contains('btn-act') && !acceso.disabled);
 acceso.click();
 comprobar('Portada: entrar lleva el foco al correo del formulario',t.d.activeElement?.id==='correo');
 comprobar('Portada: campos de acceso con etiquetas visibles',t.d.querySelector('label[for="correo"]')?.textContent.includes('Correo') && t.d.querySelector('label[for="clave"]')?.textContent.includes('Contraseña'));
 t.d.getElementById('correo').value='persona@example.invalid'; acceso.click();
 comprobar('Portada: volver a pulsar el acceso conserva lo escrito',t.d.getElementById('correo').value==='persona@example.invalid');
 t.w.ponEstado({ok:false,login:true,txt:'Sin sesión'});
 comprobar('Portada: refrescar estado no borra el formulario abierto',!!t.d.getElementById('correo'));
 comprobar('Portada: foto decorativa local del conjunto',t.d.querySelector('body > img.foto-portada')?.getAttribute('src')==='img/portada-viajes.webp' && t.d.querySelector('body > img.foto-portada')?.getAttribute('aria-hidden')==='true');
 comprobar('Portada: oscuro inicial sin sobrescribir preferencias',t.w.eval('TEMA.valor')==='oscuro');
 t.w.localStorage.setItem('tema_viajes','claro');t.w.eval('TEMA.aplica()');
 comprobar('Portada: la preferencia clara guardada sigue funcionando',t.w.eval('TEMA.valor')==='claro' && t.d.body.classList.contains('claro'));
 t.w.localStorage.setItem('tema_viajes','oscuro');t.w.eval('TEMA.aplica()');

 comprobar('Portada: Crear es la primera acción del contenido',t.d.querySelector('main a')?.classList.contains('crear'));
 comprobar('Portada: Crear aparece una sola vez',t.d.querySelectorAll('a.crear').length===1);
 comprobar('Portada: Por viajar está seleccionado al abrir',t.d.getElementById('ver-por-viajar')?.getAttribute('aria-pressed')==='true');
 comprobar('Portada: Por viajar muestra futuro y sin fechas, separa terminados',!!t.d.querySelector('a.futuro') && !t.d.querySelector('a.hecho'));
 t.d.getElementById('ver-pasados').click();
 comprobar('Portada: Viajes pasados conserva estado Terminado',t.d.querySelector('a.hecho')?.textContent.includes('Terminado') && !t.d.querySelector('a.futuro'));
 comprobar('Portada: las fichas fijas pasadas no tienen borrado',!t.d.querySelector('[data-borrar]'));
 t.d.getElementById('ver-por-viajar').click();
 comprobar('Portada: volver a Por viajar conserva el estado del viaje propio',t.d.querySelector('a.futuro')?.textContent.includes('Próximamente'));

 const botones=t.d.querySelectorAll('[data-borrar]');
 comprobar('Portada: solo el viaje propio ofrece borrar',botones.length===1 && botones[0].dataset.borrar===viaje.id);
 if(!botones.length){t.w.close();return;}
 comprobar('Portada: borrar está fuera del enlace de navegación',!botones[0].closest('a'));
 botones[0].click();
 const dialogo=t.d.getElementById('confirmar-borrado');
 comprobar('Portada: confirmación visible con el nombre exacto',!dialogo.hidden && dialogo.textContent.includes(viaje.nombre));
 comprobar('Portada: pedir confirmación no borra ni navega',t.escrituras()===0 && !t.w.__borrado && t.w.location.href==='https://x/');
 t.d.getElementById('cancelar-borrado').click();
 comprobar('Portada: cancelar conserva el viaje y cierra',dialogo.hidden && JSON.parse(t.almacen.viajes_propios).length===1 && !t.w.__borrado);
 t.d.querySelector('[data-borrar]').click();t.d.getElementById('aceptar-borrado').click();await esperar(100);
 comprobar('Portada: confirmar quita solo el propio y solicita el borrado seguro',JSON.parse(t.almacen.viajes_propios).length===0 && t.w.__borrado===viaje.id);
 comprobar('Portada: Asturias occidental no reaparece al borrar el propio',t.d.querySelectorAll('a.viaje').length===0 && !t.d.querySelector('[data-borrar]'));
 t.d.getElementById('ver-pasados').click();
 comprobar('Portada: ficha fija pasada intacta tras borrar',!!t.d.querySelector('a.hecho') && !t.d.querySelector('[data-borrar]'));
 t.d.getElementById('ver-por-viajar').click();
 comprobar('Portada: se comunica la confirmación de nube sin afirmar lectura',/confirmado en la nube/.test(t.d.getElementById('aviso-portada').textContent));
 comprobar('Portada: flujo sin errores de JavaScript',t.dom.errores.length===0);
 t.w.close();
 t=await montar(false);t.d.querySelector('[data-borrar]').click();t.d.getElementById('aceptar-borrado').click();await esperar(100);
 comprobar('Portada: fallo de almacenamiento conserva datos y no toca nube',JSON.parse(t.almacen.viajes_propios).length===1 && !t.w.__borrado);
 comprobar('Portada: fallo de almacenamiento explica el problema',/No se pudo guardar/.test(t.d.getElementById('error-borrado').textContent));t.w.close();
 t=await montar();t.w.eval('SYNC.borrar = async id => { SYNC.marcarBorrado(id); return false; }');
 t.d.querySelector('[data-borrar]').click();t.d.getElementById('aceptar-borrado').click();await esperar(100);
 comprobar('Portada: sin confirmación remota conserva una lápida pendiente',JSON.parse(t.almacen.viajes_borrados).includes(viaje.id) && /pendiente/.test(t.d.getElementById('aviso-portada').textContent));t.w.close();
};
if(require.main===module){
 const fs=require('fs'),path=require('path'),Module=require('module'),f=path.join(__dirname,'probar.js'),s=fs.readFileSync(f,'utf8');
 const m=new Module(f,module);m.filename=f;m.paths=module.paths;m._compile(s.slice(0,s.indexOf('/* ═══ Ejecutar ═══ */'))+'\nmodule.exports={abrir,esperar};',f);
 let n=0,fallos=0;module.exports((x,ok)=>{n++;if(!ok)fallos++;console.log(`${ok?'✓':'✗'} ${x}`)},m.exports.abrir,m.exports.esperar).then(()=>{console.log(`${n} comprobaciones · ${fallos} fallos`);process.exit(fallos?1:0)}).catch(e=>{console.error(e.message);process.exit(1)});
}
