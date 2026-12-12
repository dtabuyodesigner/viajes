import {spawn} from 'node:child_process';
import fs from 'node:fs/promises';
import path from 'node:path';
import os from 'node:os';
const base=path.join(path.dirname(new URL(import.meta.url).pathname),'publicado-v115'),fase=process.argv[2]||'caliente';
await fs.mkdir(base,{recursive:true});
const archivo=path.join(base,'navegador-pruebas.json');
const perfil=fase==='frio'?JSON.parse(await fs.readFile(archivo,'utf8')).perfil:await fs.mkdtemp(path.join(os.tmpdir(),'viajes-visual-'));
await fs.rm(path.join(perfil,'DevToolsActivePort'),{force:true});
const chrome=spawn('/usr/bin/google-chrome',['--headless=new','--no-sandbox','--disable-dev-shm-usage','--disable-gpu','--no-first-run','--no-default-browser-check','--disable-background-networking','--disable-sync','--remote-debugging-address=127.0.0.1','--remote-debugging-port=0','--user-data-dir='+perfil,'about:blank'],{stdio:['ignore','ignore','pipe']});
let erroresChrome='';chrome.stderr.on('data',x=>{erroresChrome+=x;});
const pausa=n=>new Promise(r=>setTimeout(r,n));
let endpoint;
for(let i=0;i<100;i++){try{const [p,ruta]=String(await fs.readFile(path.join(perfil,'DevToolsActivePort'))).trim().split('\n');endpoint='ws://127.0.0.1:'+p+ruta;break;}catch{}await pausa(100)}
if(!endpoint)throw Error('No arrancó Chrome aislado: '+erroresChrome.slice(-500));
const ws=new WebSocket(endpoint);await new Promise((ok,no)=>{ws.addEventListener('open',ok,{once:true});ws.addEventListener('error',no,{once:true})});
let id=0;const respuestas=new Map();const errores=[];
ws.addEventListener('message',e=>{const m=JSON.parse(e.data);if(m.id){const p=respuestas.get(m.id);if(p){clearTimeout(p.tope);respuestas.delete(m.id);m.error?p.no(Error(m.error.message)):p.ok(m.result)}}else if(m.method==='Runtime.exceptionThrown'){errores.push(m.params.exceptionDetails.text)}});
function cdp(method,params={},sessionId){return new Promise((ok,no)=>{const actual=++id;const tope=setTimeout(()=>{respuestas.delete(actual);no(Error('Tiempo agotado: '+method))},20000);respuestas.set(actual,{ok,no,tope});ws.send(JSON.stringify({id:actual,method,params,...(sessionId?{sessionId}:{})}))})}
const {targetId}=await cdp('Target.createTarget',{url:'about:blank'});const {sessionId}=await cdp('Target.attachToTarget',{targetId,flatten:true});
const enviar=(m,p)=>cdp(m,p,sessionId);
await enviar('Page.enable');await enviar('Runtime.enable');
async function evaluar(expression){const r=await enviar('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true});if(r.exceptionDetails)throw Error(r.exceptionDetails.text);return r.result.value}
async function espera(expr){for(let i=0;i<150;i++){try{if(await evaluar(expr))return}catch{}await pausa(100)}throw Error('No se cumplió: '+expr)}
async function tamano(width,height){await enviar('Emulation.setDeviceMetricsOverride',{width,height,deviceScaleFactor:1,mobile:width<600});await pausa(150)}
async function foto(nombre){const r=await enviar('Page.captureScreenshot',{format:'png',captureBeyondViewport:false});await fs.writeFile(path.join(base,nombre),Buffer.from(r.data,'base64'))}
const reales=[];ws.addEventListener('message',e=>{const m=JSON.parse(e.data);if(m.method==='Network.requestWillBeSent')reales.push(new URL(m.params.request.url).hostname)});
await enviar('Network.enable');
if(fase==='frio')await enviar('Network.emulateNetworkConditions',{offline:true,latency:0,downloadThroughput:0,uploadThroughput:0});
const demo=[{id:'prueba-publicacion-v115',nombre:'Viaje ficticio de comprobación',desde:'2099-01-01',hasta:'2099-01-02',salida:'',dias:[{t:'Llegada de ejemplo',dest:'Lugar de ejemplo',hotel:'Alojamiento ficticio',paradas:[{h:'17:00',txt:'Entrada de ejemplo'}]}]}];
await enviar('Page.addScriptToEvaluateOnNewDocument',{source:'window.supabase={createClient:()=>({auth:{getSession:async()=>({data:{session:null}})}})};try{if(!localStorage.getItem("viajes_propios"))localStorage.setItem("viajes_propios",'+JSON.stringify(JSON.stringify(demo))+')}catch{}'});
let resultado={fase,perfil,pruebas:[],errores};function comprobar(nombre,ok){resultado.pruebas.push({nombre,ok});console.log(`${ok?'✓':'✗'} ${nombre}`);if(!ok)throw Error(nombre)}
try{
 await tamano(390,844);await enviar('Page.navigate',{url:'https://dtabuyodesigner.github.io/viajes/index.html'});
 await espera('document.querySelector("#btn-preparar-offline") && document.querySelector(".foto-portada")?.naturalWidth>0');
 comprobar('Versión115 renderizada con fondo completo',await evaluar(`document.querySelector('.ver').innerText.includes('v115') && getComputedStyle(document.querySelector('.foto-portada')).position==='fixed'`));
 comprobar('Viaje ficticio aislado y sin sesión real',await evaluar(`document.querySelector('#lista').innerText.includes('Viaje ficticio de comprobación') && !document.querySelector('#salir')`));
 if(fase==='caliente'){
  await evaluar(`document.querySelector('#btn-preparar-offline').click()`);await espera(`document.querySelector('#preparacion-offline')?.textContent.includes('Copia local comprobada')`);
  resultado.preparacion=await evaluar(`document.querySelector('#preparacion-offline').textContent`);comprobar('Preparación pública de los tres SW',resultado.preparacion.includes('controlador activo'));
  await foto('portada-publicada.png');
 }else{
  comprobar('Arranque frío con red bloqueada',await evaluar('navigator.onLine===false'));
  comprobar('Icono Apple180 disponible sin red',await evaluar(`fetch('img/icono-viajes-180.png').then(r=>r.ok)`));
  await enviar('Page.navigate',{url:'https://dtabuyodesigner.github.io/viajes/viaje/?id=prueba-publicacion-v115'});await espera(`document.querySelector('#title')?.textContent==='Llegada de ejemplo'`);
  comprobar('Itinerario y alojamiento ficticios legibles sin red',await evaluar(`document.querySelector('#v-hoy').innerText.includes('Alojamiento ficticio') && document.querySelector('#v-hoy').innerText.includes('17:00')`));
  await foto('viaje-ficticio-sin-red.png');
 }
 comprobar('Sin peticiones a Supabase',!reales.some(h=>h.endsWith('supabase.co')));comprobar('Sin excepciones JavaScript',errores.length===0);
 const guardado={...resultado};delete guardado.perfil;
 await fs.writeFile(path.join(base,'verificacion-'+fase+'.json'),JSON.stringify(guardado,null,2));
 if(fase==='caliente')await fs.writeFile(archivo,JSON.stringify({perfil}));
 await cdp('Browser.close');ws.close();
}catch(e){console.error(e.message);resultado.error=e.message;delete resultado.perfil;await fs.writeFile(path.join(base,'fallo-'+fase+'.json'),JSON.stringify(resultado,null,2));try{await cdp('Browser.close')}catch{};ws.close();process.exitCode=1;}
