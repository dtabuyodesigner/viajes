#!/usr/bin/env python3
"""Comprobación local de artefactos; Pillow solo se utiliza en este ensayo."""
from pathlib import Path
from PIL import Image
import json

RAIZ=Path(__file__).resolve().parents[2]
SALIDA=Path(__file__).resolve().parent
COMPROBACIONES=0

def comprobar(condicion, mensaje):
    global COMPROBACIONES
    COMPROBACIONES += 1
    if not condicion:
        raise AssertionError(mensaje)

def verificar_png(origen, lado, color):
    with Image.open(origen) as im:
        comprobar(im.format=='PNG', 'El archivo no es PNG')
        comprobar(im.size==(lado,lado), 'Tamaño de icono incorrecto')
        im=im.convert('RGBA')
        comprobar(im.getchannel('A').getextrema()==(255,255), 'Hay transparencia')
        rgb=tuple(bytes.fromhex(color.lstrip('#')))+(255,)
        bordes=[(x,0) for x in range(lado)]+[(x,lado-1) for x in range(lado)]
        bordes += [(0,y) for y in range(lado)]+[(lado-1,y) for y in range(lado)]
        comprobar(all(im.getpixel(p)==rgb for p in bordes), 'Borde distinto del fondo; posible máscara horneada')
        comprobar(all(p[:3]!=(0,0,0) for p in im.getdata()), 'El icono contiene negro')
        blancos=[(.36,.30),(.64,.30),(.50,.77)]
        comprobar(all(im.getpixel((round(x*(lado-1)),round(y*(lado-1))))==(255,255,255,255) for x,y in blancos), 'La V no ocupa los puntos de sus brazos y base')
        comprobar(im.getpixel((round(.5*(lado-1)),round(.25*(lado-1))))==rgb, 'El centro superior no está abierto como una V')
    return {'archivo':str(origen.relative_to(RAIZ)) if isinstance(origen,Path) else 'copia_de_prueba','lado':lado,'opaco':True,'borde':'fondo completo'}

def ejecutar():
    resultados=[]
    for lado in (180,192,512):
        resultados.append(verificar_png(RAIZ/f'img/icono-viajes-{lado}.png',lado,'#1464D2'))
    for nombre,color in {'azul':'#1464D2','turquesa':'#007A83'}.items():
        for lado in (48,64,128,180,192,512):
            resultados.append(verificar_png(SALIDA/f'icono-viajes-{nombre}-{lado}.png',lado,color))
    manifest=json.loads((RAIZ/'manifest.json').read_text())
    comprobar({k:manifest[k] for k in ('id','scope','start_url','display')}=={'id':'./','scope':'./','start_url':'./index.html','display':'standalone'}, 'Se cambió el arranque o identidad')
    comprobar(manifest['background_color']==manifest['theme_color']=='#0B314D','Colores de manifiesto incorrectos')
    comprobar(len(manifest['icons'])==2 and [i['sizes'] for i in manifest['icons']]==['192x192','512x512'],'Se cambió la lista de iconos del manifiesto')
    with Image.open(SALIDA/'comparativa-iconos.png') as im:
        comprobar(im.size==(960,540) and im.mode=='RGB','Comparativa incorrecta')
    resultado={'comprobaciones':COMPROBACIONES,'fallos':0,'iconos':resultados,'inspeccion_visual':'V reconocible en la comparativa local a128,64y48px; no es prueba de instalación en iPhone','publicacion':'ninguna'}
    (SALIDA/'verificacion-iconos.json').write_text(json.dumps(resultado,ensure_ascii=False,indent=2)+'\n')
    print(f'{COMPROBACIONES} comprobaciones correctas; {len(resultados)} PNG de iconos y comparativa revisados.')

if __name__=='__main__':
    ejecutar()
