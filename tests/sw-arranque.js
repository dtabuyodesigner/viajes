const fs=require('fs'),path=require('path'),vm=require('vm');
module.exports=async function verificar(comprobar){
 for(const carpeta of ['','viaje/','crear/','eslovenia/','asturias/']){
  const base='https://ejemplo.invalid/'+carpeta;
  const eventos={},hits=[]; let disponible=true;
  const respuesta=()=>new Response('COPIA LOCAL');
  const coincide=(request,opciones)=>{
   if(!disponible)return undefined;
   const u=new URL(typeof request==='string'?request:request.url,base);
   return (u.pathname===new URL('./index.html',base).pathname || u.pathname===new URL('./',base).pathname || u.pathname==='/sync.js') && (!u.search || opciones?.ignoreSearch) ? respuesta():undefined;
  };
  const caches={open:async()=>({match:async(r,o)=>coincide(r,o),put:async()=>{}}),match:async(r,o)=>coincide(r,o)};
  vm.runInNewContext(fs.readFileSync(path.join(__dirname,'..',carpeta,'sw.js'),'utf8'),{
   self:{addEventListener:(n,f)=>eventos[n]=f},location:{origin:'https://ejemplo.invalid',href:base+'sw.js'},
   caches,URL,Response,AbortController,fetch:()=>{hits.push(1);return new Promise(()=>{});},
   setTimeout:(f,n)=>setTimeout(f,Math.min(n,15)),clearTimeout
  });
  async function pedir(url,destination='document'){
   let promesa;eventos.fetch({request:{url:new URL(url,base).href,method:'GET',destination,mode:destination==='document'?'navigate':'cors'},respondWith:p=>promesa=p,waitUntil:()=>{}});
   return Promise.race([Promise.resolve(promesa).then(async r=>r?{status:r.status,texto:await r.text()}:null),new Promise(ok=>setTimeout(()=>ok(null),120))]);
  }
  let r=await pedir('./?id=viaje-ficticio');
  comprobar(`${carpeta||'portada/'}: arranque con copia local aunque la red se atasque`,r?.texto==='COPIA LOCAL' && hits.length===0);
  r=await pedir('/sync.js','script');
  comprobar(`${carpeta||'portada/'}: código guardado sin esperar una red atascada`,r?.texto==='COPIA LOCAL' && hits.length===0);
  r=await pedir('ausente.js','script');
  comprobar(`${carpeta||'portada/'}: archivo ausente tiene tope y no recibe HTML`,r?.status===504 && !r.texto.includes('<html'));
  disponible=false;r=await pedir('./?id=viaje-ficticio');
  comprobar(`${carpeta||'portada/'}: sin copia de la app muestra cómo recuperarla`,r?.status===503 && r.texto.includes('Abre la app con conexión'));

 }
};
if(require.main===module){let n=0,f=0;module.exports((s,ok)=>{n++;if(!ok)f++;console.log(`${ok?'✓':'✗'} ${s}`)}).then(()=>{console.log(`${n} comprobaciones · ${f} fallos`);process.exit(f?1:0)}).catch(e=>{console.error(e);process.exit(1)});}
