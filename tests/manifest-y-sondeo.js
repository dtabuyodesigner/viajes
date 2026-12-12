const fs=require('fs'),path=require('path'),vm=require('vm');
module.exports=async function verificar(comprobar){
 const raiz=path.join(__dirname,'..'),m=JSON.parse(fs.readFileSync(path.join(raiz,'manifest.json'),'utf8'));
 const base='https://ejemplo.invalid/viajes/manifest.json',inicio=new URL(m.start_url,base),scope=new URL(m.scope,base);
 comprobar('Instalación: manifiesto enlazado y entrada local sin consulta',fs.readFileSync(path.join(raiz,'index.html'),'utf8').includes('href="manifest.json"') && inicio.pathname==='/viajes/index.html' && !inicio.search);
 const apple=fs.readFileSync(path.join(raiz,'img/icono-viajes-180.png'));
 comprobar('Instalación: iPhone enlaza icono PNG180 local',fs.readFileSync(path.join(raiz,'index.html'),'utf8').includes('href="img/icono-viajes-180.png" sizes="180x180"') && apple.readUInt32BE(16)===180 && apple.readUInt32BE(20)===180);
 comprobar('Instalación: identidad, alcance y modo del icono explícitos',new URL(m.id,base).href===scope.href && inicio.href.startsWith(scope.href) && m.display==='standalone');
 comprobar('Instalación: iconos locales completos de192 y512 píxeles',m.icons.length===2 && m.icons.every(i=>{const b=fs.readFileSync(path.join(raiz,i.src));const n=Number(i.sizes.split('x')[0]);return b.readUInt32BE(16)===n && b.readUInt32BE(20)===n}));
 for(const carpeta of ['','viaje/','crear/','eslovenia/','asturias/']){
  const eventos={},baseApp='https://ejemplo.invalid/viajes/'+carpeta;let falta=false;
  vm.runInNewContext(fs.readFileSync(path.join(raiz,carpeta,'sw.js'),'utf8'),{URL,Response,AbortController,setTimeout,clearTimeout,location:{origin:'https://ejemplo.invalid'},self:{registration:{scope:baseApp},addEventListener:(n,f)=>eventos[n]=f},caches:{open:async()=>({match:async u=>falta && u.endsWith('/index.html')?undefined:{ok:true}})}});
  async function consulta(){let resultado,tarea;eventos.message({data:{tipo:'comprobar-offline'},ports:[{postMessage:r=>resultado=r}],waitUntil:p=>tarea=p});await tarea;return resultado}
  let r=await consulta();comprobar(`${carpeta||'portada/'}: el propio SW responde qué versión está guardada`,typeof r?.cache==='string' && Array.isArray(r.faltan) && r.faltan.length===0);
  falta=true;r=await consulta();comprobar(`${carpeta||'portada/'}: el sondeo detecta HTML ausente`,r?.faltan.includes('./index.html'));
  const texto=fs.readFileSync(path.join(raiz,carpeta,'sw.js'),'utf8');const lista=vm.runInNewContext(texto.match(/const ARCHIVOS = (\[[\s\S]*?\]);/)[1]);
  comprobar(`${carpeta||'portada/'}: instalación guarda manifiesto e iconos`,['manifest.json','img/icono-viajes-180.png','img/icono-viajes-192.png','img/icono-viajes-512.png'].every(x=>lista.some(a=>new URL(a,baseApp).pathname==='/viajes/'+x)));
 }
};
if(require.main===module){let n=0,f=0;module.exports((s,ok)=>{n++;if(!ok)f++;console.log(`${ok?'✓':'✗'} ${s}`)}).then(()=>{console.log(`${n} comprobaciones · ${f} fallos`);process.exit(f?1:0)}).catch(e=>{console.error(e);process.exit(1)});}
