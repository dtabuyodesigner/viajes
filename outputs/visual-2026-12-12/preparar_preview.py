"""Copia de pruebas con datos ficticios. No lee viajes privados ni reutiliza sesiones."""
from pathlib import Path
import shutil,json,base64
BASE=Path(__file__).parent
REPO=BASE.parents[1]
ARCHIVOS=['index.html','sync.js','sw.js','manifest.json','img/icono-viajes-180.png','img/icono-viajes-192.png','img/icono-viajes-512.png','crear/index.html','crear/sw.js','viaje/index.html','viaje/sw.js','assets/app.js','asturias/index.html','asturias/datos.js','asturias/sw.js','eslovenia/index.html','eslovenia/datos.js','eslovenia/sw.js','eslovenia/fotos/bled-osojnica.jpg','img/eslovenia-ilustrado.jpg','img/eslovenia-portada.svg','img/portada-viajes.webp']
def preparar():
 sitio=BASE/'preview';sitio.mkdir(exist_ok=True)
 foto='data:image/webp;base64,'+base64.b64encode((REPO/'img/portada-viajes.webp').read_bytes()).decode()
 viajes=[{'id':'demo-montana','nombre':'Escapada a la montaña','desde':'2027-02-12','hasta':'2027-02-15','salida':'','fotoPortada':foto,'dias':[{'t':'Llegada a la montaña','dest':'Pueblo de montaña','hotel':'Alojamiento de ejemplo','paradas':[{'h':'17:00','txt':'Entrada de ejemplo','n':'Datos ficticios para revisar el diseño'}]}]}, {'id':'demo-costa','nombre':'Unos días junto al mar','desde':'','hasta':'','salida':'','dias':[{'t':'Paseo por la costa','paradas':[]}]}, {'id':'demo-pasado','nombre':'El viaje del verano','desde':'2026-08-01','hasta':'2026-08-05','dias':[{'t':'Recuerdo del viaje','paradas':[]}]}]
 semilla='<script>try{if(!localStorage.getItem("viajes_propios"))localStorage.setItem("viajes_propios",'+json.dumps(json.dumps(viajes,ensure_ascii=False))+')}catch{}</script>'
 for archivo in ARCHIVOS:
  destino=sitio/archivo;destino.parent.mkdir(parents=True,exist_ok=True);shutil.copyfile(REPO/archivo,destino)
  if archivo.endswith('.html'):destino.write_text(destino.read_text().replace('<head>','<head>'+semilla,1))
 p=sitio/'sync.js';p.write_text(p.read_text()+'\nSYNC.conectar=async()=>null;\nSYNC.estado=async()=>({ok:false,login:true,txt:"Vista previa local"});\n')
 return sitio
if __name__=='__main__':print(preparar())
