import {spawn} from 'node:child_process';
import fs from 'node:fs/promises';
import path from 'node:path';
import os from 'node:os';
const base=path.dirname(new URL(import.meta.url).pathname),fase=process.argv[2]||'caliente';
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
const url='http://127.0.0.1:18772/index.html';let resultado={fase,perfil,pruebas:[],errores};
function comprobar(nombre,ok,detalle){resultado.pruebas.push({nombre,ok,detalle});console.log(`${ok?'✓':'✗'} ${nombre}`);if(!ok)throw Error(nombre+' '+JSON.stringify(detalle))}
try{
 await tamano(390,844);await enviar('Page.navigate',{url});await espera('document.querySelector("#btn-preparar-offline") && document.querySelector(".foto-portada")?.naturalWidth>0');
 if(fase==='caliente'){
  const medidas=[];
  for(const [w,h,n] of [[390,844,'portada-movil-390.png'],[320,844,'portada-movil-320.png'],[1280,900,'portada-escritorio.png']]){
   await tamano(w,h);const m=await evaluar(`({ancho:innerWidth,contenido:document.documentElement.scrollWidth,fondo:getComputedStyle(document.querySelector('.foto-portada')).position,primera:document.querySelector('main a')?.textContent.trim(),imagen:document.querySelector('.foto-portada')?.naturalWidth})`);medidas.push(m);
   comprobar('Vista '+w+' sin desbordamiento y fondo de pantalla',m.contenido<=m.ancho+1 && m.fondo==='fixed' && m.imagen>0,m);await foto(n);
  }
  await tamano(390,844);await evaluar(`document.querySelector('[data-tema="claro"]').click()`);await pausa(100);await foto('portada-movil-claro.png');
  const contraste=await evaluar(`(()=>{const l=c=>{const a=c.match(/[\\d.]+/g).slice(0,3).map(Number).map(v=>{v/=255;return v<=.04045?v/12.92:((v+.055)/1.055)**2.4});return .2126*a[0]+.7152*a[1]+.0722*a[2]};return [['.crear b','.crear'],['.crear small','.crear'],['.filtro-viajes[aria-pressed=true]','.filtro-viajes[aria-pressed=true]'],['.viaje .fechas','.viaje'],['.borrar-propio','.borrar-propio'],['.estado-linea','.mantenimiento']].map(([a,b])=>{const x=l(getComputedStyle(document.querySelector(a)).color),y=l(getComputedStyle(document.querySelector(b)).backgroundColor);return {texto:a,ratio:(Math.max(x,y)+.05)/(Math.min(x,y)+.05)}})})()`);
  comprobar('Textos de paneles claros con contraste mínimo4.5',contraste.every(x=>x.ratio>=4.5),contraste);
  await evaluar(`document.querySelector('[data-tema="oscuro"]').click()`);await evaluar('scrollTo(0,document.documentElement.scrollHeight)');await pausa(150);await foto('portada-movil-abajo.png');
  comprobar('Fondo también presente al bajar',await evaluar(`scrollY>0 && getComputedStyle(document.querySelector('.foto-portada')).position==='fixed'`));
  await evaluar(`document.querySelector('#btn-preparar-offline').click()`);await espera(`document.querySelector('#preparacion-offline')?.textContent.includes('Copia local comprobada')`);
  resultado.preparacion=await evaluar(`document.querySelector('#preparacion-offline').textContent`);comprobar('Preparación confirma los tres SW y viajes ficticios',resultado.preparacion.includes('controlador activo'));
  await evaluar(`document.querySelector('#ver-pasados').click()`);comprobar('Filtro de viajes pasados responde',await evaluar(`document.querySelector('#ver-pasados').getAttribute('aria-pressed')==='true' && document.querySelector('#lista').innerText.includes('El viaje del verano')`));
  await evaluar(`document.querySelector('#ver-por-viajar').click()`);await evaluar(`document.querySelector('[data-borrar="demo-costa"]').click()`);comprobar('Confirmación de borrado ficticio sin acción involuntaria',await evaluar(`!document.querySelector('#confirmar-borrado').hidden && document.querySelector('#cancelar-borrado')===document.activeElement`));await evaluar(`document.querySelector('#cancelar-borrado').click()`);
  resultado.medidas=medidas;resultado.contrasteClaro=contraste;
 }else{
  comprobar('Arranque en proceso nuevo con servidor detenido',await evaluar(`document.querySelector('#lista').innerText.includes('Escapada a la montaña') && document.querySelector('.foto-portada').naturalWidth===1440`));await foto('portada-frio-sin-servidor.png');
  const icono=await evaluar(`fetch('img/icono-viajes-180.png').then(r=>r.ok)`);comprobar('Icono Apple180 servido sin servidor',icono);
  await enviar('Page.navigate',{url:'http://127.0.0.1:18772/viaje/?id=demo-montana'});await espera(`document.querySelector('#title')?.textContent==='Llegada a la montaña'`);comprobar('Viaje ficticio releído sin servidor',await evaluar(`document.querySelector('#v-hoy').innerText.includes('Alojamiento de ejemplo') && document.querySelector('#v-hoy').innerText.includes('17:00')`));
 }
 comprobar('Sin excepciones de JavaScript',errores.length===0,errores);
 await fs.writeFile(fase==='caliente'?archivo:path.join(base,'verificacion-frio.json'),JSON.stringify(resultado,null,2));
 await cdp('Browser.close');ws.close();
}catch(e){resultado.error=e.message;await fs.writeFile(path.join(base,'fallo-'+fase+'.json'),JSON.stringify(resultado,null,2));console.error(e.message);try{await cdp('Browser.close')}catch{};ws.close();process.exitCode=1;}
