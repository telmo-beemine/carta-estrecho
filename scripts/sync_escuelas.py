"""Descarga los cursos del agente de escuelas y los guarda en data/escuelas.json.

Uso:  COURSES_API_URL=https://… python3 scripts/sync_escuelas.py
      python3 scripts/sync_escuelas.py --desde respuesta.json   (sin red)

COURSES_API_MODE: «live» (todo lo que no esté rechazado) o «publicado» (solo lo aprobado en la hoja).
Si la respuesta es rara (error, vacía o con menos de la mitad de cursos que antes), termina con error
y conserva los datos anteriores. No descarga fotos ni logotipos de las escuelas.
"""
import argparse
import hashlib
import json
import os
import re
import sys
import unicodedata
from datetime import datetime, timezone
from pathlib import Path
from urllib.parse import urlencode, urlsplit
from urllib.request import Request, urlopen

ROOT = Path(__file__).resolve().parents[1]
SALIDA = ROOT/'data/escuelas.json'
LIMITE = 500
TITULACIONES = {
    'Licencia de Navegación': 'licencia-de-navegacion', 'PNB': 'pnb', 'PER': 'per', 'Patrón de Yate': 'patron-de-yate',
    'Capitán de Yate': 'capitan-de-yate', 'PER Ampliado': 'practicas', 'Prácticas Motor': 'practicas', 'Prácticas Vela': 'practicas',
    'Prácticas Baleares': 'practicas', 'Radio / ROCA': 'practicas', 'STCW / Profesional': 'profesional', 'PPER': 'profesional',
    'Vela Crucero': 'vela', 'Vela Ligera': 'vela'}
MODALIDADES = {'Presencial', 'Online', 'Mixto', 'Solo Prácticas'}
COMUNIDADES = {'Comunidad Valenciana': 'Comunitat Valenciana', 'Baleares': 'Illes Balears', 'Islas Baleares': 'Illes Balears', 'Asturias': 'Principado de Asturias',
               'Murcia': 'Región de Murcia', 'Madrid': 'Comunidad de Madrid', 'Navarra': 'Comunidad Foral de Navarra', 'Euskadi': 'País Vasco'}
# Posición aproximada para el mapa: capital de la provincia o puerto conocido
PROVINCIAS = {'A Coruña': (43.37, -8.40), 'Álava': (42.85, -2.67), 'Albacete': (38.99, -1.86), 'Alicante': (38.34, -.48), 'Almería': (36.83, -2.46), 'Asturias': (43.54, -5.66),
    'Ávila': (40.66, -4.70), 'Badajoz': (38.88, -6.97), 'Illes Balears': (39.56, 2.63), 'Barcelona': (41.38, 2.18), 'Bizkaia': (43.35, -3.01), 'Burgos': (42.34, -3.70),
    'Cáceres': (39.48, -6.37), 'Cádiz': (36.53, -6.29), 'Cantabria': (43.46, -3.80), 'Castellón': (39.97, .02), 'Ciudad Real': (38.99, -3.93), 'Córdoba': (37.89, -4.78),
    'Cuenca': (40.07, -2.14), 'Gipuzkoa': (43.32, -1.98), 'Girona': (41.98, 2.82), 'Granada': (36.73, -3.52), 'Guadalajara': (40.63, -3.17), 'Huelva': (37.25, -6.95),
    'Huesca': (42.14, -.41), 'Jaén': (37.77, -3.79), 'La Rioja': (42.47, -2.45), 'Las Palmas': (28.13, -15.43), 'León': (42.60, -5.57), 'Lleida': (41.62, .62), 'Lugo': (43.66, -7.36),
    'Madrid': (40.42, -3.70), 'Málaga': (36.72, -4.42), 'Murcia': (37.60, -.98), 'Navarra': (42.81, -1.65), 'Ourense': (42.34, -7.86), 'Palencia': (42.01, -4.53),
    'Pontevedra': (42.24, -8.72), 'Salamanca': (40.97, -5.66), 'Santa Cruz de Tenerife': (28.47, -16.25), 'Segovia': (40.95, -4.12), 'Sevilla': (37.39, -5.99), 'Soria': (41.76, -2.47),
    'Tarragona': (41.11, 1.25), 'Teruel': (40.34, -1.11), 'Toledo': (39.86, -4.02), 'Valencia': (39.45, -.32), 'Valladolid': (41.65, -4.72), 'Zamora': (41.50, -5.74),
    'Zaragoza': (41.65, -.89), 'Ceuta': (35.89, -5.31), 'Melilla': (35.29, -2.94)}
ALIAS = {'Baleares': 'Illes Balears', 'Islas Baleares': 'Illes Balears', 'Mallorca': 'Illes Balears', 'Vizcaya': 'Bizkaia', 'Guipúzcoa': 'Gipuzkoa', 'Gerona': 'Girona',
         'La Coruña': 'A Coruña', 'Coruña': 'A Coruña', 'Castelló': 'Castellón', 'Tenerife': 'Santa Cruz de Tenerife', 'Gran Canaria': 'Las Palmas', 'Principado de Asturias': 'Asturias'}
COMUNIDAD_DE = {'Valencia': 'Comunitat Valenciana', 'Alicante': 'Comunitat Valenciana', 'Castellón': 'Comunitat Valenciana', 'Madrid': 'Comunidad de Madrid', 'Barcelona': 'Cataluña',
                'Girona': 'Cataluña', 'Tarragona': 'Cataluña', 'Sevilla': 'Andalucía', 'Cádiz': 'Andalucía', 'Málaga': 'Andalucía', 'Illes Balears': 'Illes Balears', 'Murcia': 'Región de Murcia'}
PUERTOS = [('gelves', 37.34, -6.02), ('algeciras', 36.12, -5.44), ('garraf', 41.25, 1.90), ('port olimpic', 41.39, 2.20), ('port forum', 41.41, 2.23), ('san juan', 40.37, -4.33)]


class DatosInvalidos(Exception):
    pass


def simple(texto):
    return unicodedata.normalize('NFD', str(texto).lower()).encode('ascii', 'ignore').decode()


def limpio(valor, largo=300):
    texto = re.sub(r'<[^>]*>', ' ', str(valor or ''))
    texto = ' '.join(''.join(c if c.isprintable() else ' ' for c in texto).replace('<', '').replace('>', '').split())
    return texto if len(texto) <= largo else texto[:largo - 1].rsplit(' ', 1)[0] + '…'


def enlace(valor, dominio):
    """URL https de la escuela. Las páginas de pago o carrito se cambian por la portada."""
    texto = str(valor or '').strip()
    m = re.fullmatch(r'\[[^\]]*\]\((.+)\)', texto)
    texto = m[1] if m else texto
    partes = urlsplit(texto)
    if partes.scheme != 'https' or not partes.hostname or partes.username or re.search(r'[\s"\'<>\\]', texto):
        return f'https://{dominio}/' if re.fullmatch(r'[a-z0-9-]+(\.[a-z0-9-]+)+', dominio) else None
    if re.search(r'checkout|/cart|carrito|/step/', partes.path):
        return f'https://{partes.hostname}/'
    return texto


def sedes(puerto):
    return [s.strip() for s in re.split(r'\s*/\s*|\s*,\s*', puerto) if s.strip()]


def provincia(nombre):
    return ALIAS.get(nombre, nombre)


def tipo_curso(titulacion, modalidad, titulo, incluye, duracion=''):
    """Qué se compra: «completo» = teoría y todas las prácticas obligatorias, sin extras."""
    t, i = simple(titulo), simple(incluye)
    if modalidad == 'Solo Prácticas':
        return 'practicas'
    if titulacion == 'Licencia de Navegación':
        return 'privado' if 'privad' in t or 'individual' in i else 'completo'
    if titulacion not in ('PNB', 'PER', 'Patrón de Yate', 'Capitán de Yate'):
        return ''
    i = re.sub(r'\([^)]*\bvela\b[^)]*aparte\)', '', i)
    if re.search(r'y/o|\bpuente\b|\bopcion(es)? (a|de|con) ([a-z]+ )?(con )?(pack|practica)', t + ' ' + i):
        return 'otro'
    # «Prácticas y tasas aparte» las deja fuera; «prácticas (8h). Tasas aparte» no.
    aparte = re.search(r'practicas(( [a-z]+)? [ye] tasas)?((?!tasas|psicotecnic)[^;+.])*(aparte|no incluid)', i)
    horas = {'PNB': r'\b8\s?h|\(8h\)', 'PER': r'\b16\s?h', 'Patrón de Yate': r'\b48\s?h', 'Capitán de Yate': r'\b48\s?h'}[titulacion]
    navega = bool(re.search(horas, i)) or ('practicas completas' in i)
    if titulacion in ('PNB', 'PER'):
        navega = navega and ('radio' in i or 'practicas completas' in i)
    if aparte:
        return 'teoria'
    if not navega:
        dudoso = re.search(r'practicas|\bmotor\b|\bradio\b|travesia', t + ' ' + i + ' ' + simple(duracion))
        return 'teoria' if not dudoso and re.search(r'teor|clases|aula|astronomia', t + ' ' + i) else 'otro'
    extra = r'\bvela\b|baleares|stcw' if titulacion in ('PNB', 'PER') else r'\bvela\b|stcw'
    return 'extras' if re.search(extra, t + ' ' + i) else 'completo'


def normaliza(c, ahora):
    u, p, k = c.get('ubicacion') or {}, c.get('precio') or {}, c.get('contacto') or {}
    titulacion, modalidad = limpio(c.get('titulacion')), limpio(c.get('modalidad'))
    escuela = re.sub(r'\s*\([^)]*\)\s*$', '', limpio(c.get('escuela'), 90)).strip()
    titulo, incluye = limpio(c.get('titulo'), 120), limpio(c.get('incluye'), 260)
    dominio = limpio(c.get('dominio'), 90).lower()
    pagina = TITULACIONES.get(titulacion)
    destino = enlace(c.get('url_curso'), dominio)
    if not (pagina and escuela and titulo and destino and modalidad in MODALIDADES):
        return None
    if modalidad == 'Solo Prácticas' and pagina in ('pnb', 'per', 'patron-de-yate', 'capitan-de-yate'):
        pagina = 'practicas'
    prov, lista = provincia(limpio(u.get('provincia'))), sedes(limpio(u.get('puerto'), 200))
    comunidad = COMUNIDADES.get(limpio(u.get('ccaa')), limpio(u.get('ccaa')))
    # Con varias sedes, el título puede decir de cuál se trata: «… (Valencia)»
    for sede in lista if len(lista) > 1 else []:
        m = re.search(r'\(([^)]+)\)$', sede)
        lugar = provincia(m[1]) if m else ''
        if lugar in PROVINCIAS and re.search(r'\b' + re.escape(simple(m[1])) + r'\b', simple(titulo)):
            prov, comunidad, lista = lugar, COMUNIDAD_DE.get(lugar, comunidad), [sede]
            break
    lista = [re.sub(r'\s*\([^)]*\)$', '', s) for s in lista]
    localidad = lista[0] if len(lista) == 1 and simple(lista[0]) != simple(prov) else prov
    if len(localidad) > 32:
        localidad = prov
    lat, lon = PROVINCIAS.get(prov, (None, None))
    if len(lista) == 1:
        lat, lon = next(((a, o) for n, a, o in PUERTOS if n in simple(lista[0])), (lat, lon))
    importe = p.get('importe')
    importe = round(float(importe), 2) if isinstance(importe, (int, float)) and not isinstance(importe, bool) and 10 <= importe <= 10000 else None
    if importe is not None and importe == int(importe):
        importe = int(importe)
    confianza = limpio(p.get('confianza'), 30)
    h = re.match(r'(\d+(?:[.,]\d+)?)\s*h', simple(c.get('duracion')))
    telefono = limpio(k.get('telefono'), 30)
    correo = limpio(k.get('email'), 90)
    try:
        visto = min(datetime.fromisoformat(c['fecha_escaneo']).astimezone(timezone.utc), ahora)
    except (KeyError, TypeError, ValueError):
        visto = ahora
    dato = dict(
        # El id del agente se corta y puede repetirse: se añade el título para distinguirlos.
        id='esc-' + hashlib.sha256(f'{c.get("id")}|{titulo}'.encode()).hexdigest()[:10],
        titulo=titulo, pagina=pagina, actividad='Titulaciones náuticas' if pagina != 'vela' else 'Vela', especialidad=titulacion, tipo='Curso', modalidad=modalidad,
        paquete=tipo_curso(titulacion, modalidad, titulo, incluye, c.get('duracion') or ''), localidad=localidad, provincia=prov, comunidad=comunidad, sedes=lista if len(lista) > 1 else None,
        duracion=limpio(c.get('duracion'), 60) if simple(c.get('duracion')) != 'a consultar' else '', horas=float(h[1].replace(',', '.')) if h else None, nivel='Oficial',
        precio=importe, unidad='curso', tipo_precio='desde' if confianza == 'Desde / Estimado' else 'publicado', verificar=confianza == 'Verificado Search' or None,
        incluye=incluye, escuela=escuela, fuente='Web de la escuela', url=destino,
        telefono=telefono if re.fullmatch(r'\+?[\d ]{9,18}', telefono) else None, correo=correo if re.fullmatch(r'[\w.+-]+@[\w-]+(\.[\w-]+)+', correo) else None,
        visto=visto.date().isoformat(), lat=lat, lon=lon)
    return {a: b for a, b in dato.items() if b not in (None, '')}


def descarga(url, modo):
    if urlsplit(url).scheme != 'https':
        raise DatosInvalidos('COURSES_API_URL debe empezar por https://')
    cursos, total = [], None
    while total is None or len(cursos) < total:
        destino = url + ('&' if '?' in url else '?') + urlencode(dict(nocache=1, estado=modo, limit=LIMITE, offset=len(cursos)))
        with urlopen(Request(destino, headers={'User-Agent': 'cursosdebarco.com'}), timeout=90) as r:
            bloque = json.loads(r.read(20_000_000))
        comprueba(bloque)
        total = bloque['total_filtrados']
        cursos += bloque['cursos']
        if not bloque['cursos']:
            break
    return {'ok': True, 'total_filtrados': total, 'cursos': cursos}


def comprueba(datos):
    if not isinstance(datos, dict) or datos.get('ok') is not True or not isinstance(datos.get('cursos'), list) or not isinstance(datos.get('total_filtrados'), int):
        raise DatosInvalidos('La API no ha devuelto un catálogo válido.')


def procesa(datos, anterior=None, ahora=None):
    comprueba(datos)
    ahora = ahora or datetime.now(timezone.utc)
    if len(datos['cursos']) < datos['total_filtrados']:
        raise DatosInvalidos('Faltan cursos: la descarga está incompleta.')
    unicos, descartados = {}, 0
    for c in datos['cursos']:
        n = normaliza(c, ahora) if isinstance(c, dict) else None
        if n:
            unicos.setdefault(n['id'], n)
        else:
            descartados += 1
    cursos = sorted(unicos.values(), key=lambda c: (c['pagina'], simple(c['escuela']), c['titulo'], c['id']))
    antes = (anterior or {}).get('cursos', [])
    if not cursos:
        raise DatosInvalidos('El catálogo ha llegado vacío.')
    if len(cursos) < len(antes) / 2:
        raise DatosInvalidos(f'El catálogo baja de {len(antes)} a {len(cursos)} cursos. Revísalo antes de publicarlo.')
    sin_fecha = lambda l: [{k: v for k, v in c.items() if k != 'visto'} for c in l]
    revisado = max(c['visto'] for c in cursos)
    cambio = anterior['cambiado'] if anterior and sin_fecha(antes) == sin_fecha(cursos) else revisado
    return {'revisado': revisado, 'cambiado': cambio, 'cursos': cursos}, descartados


def main():
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument('--desde', type=Path, help='Respuesta de la API guardada en un archivo')
    args = parser.parse_args()
    anterior = json.loads(SALIDA.read_text()) if SALIDA.is_file() else None
    try:
        if args.desde:
            datos = json.loads(args.desde.read_text())
        else:
            url, modo = os.environ.get('COURSES_API_URL', '').strip(), os.environ.get('COURSES_API_MODE', '').strip() or 'live'
            if not url or modo not in ('live', 'publicado'):
                raise DatosInvalidos('Configura COURSES_API_URL y, si quieres, COURSES_API_MODE (live o publicado).')
            datos = descarga(url, modo)
        nuevo, descartados = procesa(datos, anterior)
    except DatosInvalidos as e:
        sys.exit(f'No se actualiza nada. {e}')
    except (OSError, ValueError) as e:
        # Sin detalles: el mensaje de red podría incluir la dirección de la API.
        sys.exit(f'No se actualiza nada. No se ha podido leer la API ({type(e).__name__}).')
    SALIDA.write_text('{\n"revisado": %s,\n"cambiado": %s,\n"cursos": [\n%s\n]}\n' % (
        json.dumps(nuevo['revisado']), json.dumps(nuevo['cambiado']), ',\n'.join(json.dumps(c, ensure_ascii=False) for c in nuevo['cursos'])))
    print(len(nuevo['cursos']), 'cursos de', len({c['escuela'] for c in nuevo['cursos']}), 'escuelas;', descartados, 'descartados')


if __name__ == '__main__':
    main()
