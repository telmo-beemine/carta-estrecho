"""Genera las páginas de /cursos/ con data/cursos.json (fichas propias) y data/escuelas.json (agente).

Uso: python3 scripts/generar_cursos.py
data/cursos.json se edita a mano: surf, vela, paddle surf, kitesurf y las titulaciones de zonas sin escuelas.
data/escuelas.json lo escribe scripts/sync_escuelas.py: no lo edites. Los precios, las tablas y los
recuentos de los textos se calculan solos, y el resultado conjunto queda en cursos/datos.json.
"""
import hashlib
import html
import json
import re
import unicodedata
from pathlib import Path
from statistics import median

ROOT = Path(__file__).resolve().parents[1]
BASE = 'https://cursosdebarco.com/'
DATOS = json.loads((ROOT/'data/cursos.json').read_text())
AGENTE = json.loads((ROOT/'data/escuelas.json').read_text())
MESES = 'enero febrero marzo abril mayo junio julio agosto septiembre octubre noviembre diciembre'.split()


def fecha(iso):
    a, m, d = iso.split('-')
    return f'{int(d)} de {MESES[int(m)-1]} de {a}'


FECHA, FECHA_ESC = fecha(DATOS['revisado']), fecha(AGENTE['revisado'])
MES_ANO = FECHA.split(' de ', 1)[1]
MES_ESC = FECHA_ESC.split(' de ', 1)[1]
CORREO = 'info@cursosdebarco.com'
E = lambda s: html.escape(str(s), quote=True)
UNIDAD = {'persona': 'persona', 'plaza': 'plaza', 'sesión': 'sesión', 'día': 'día', 'equipo': 'equipo', 'barco': 'barco'}


def eur(n):
    return f'{n:,.0f}'.replace(',', '.') + ' €' if n >= 10 and n == int(n) else (f'{n:,.1f}' if n < 100 else f'{n:,.0f}').replace(',', ' ').replace('.', ',').replace(' ', '.') + ' €'


def redondo(n):
    return eur(int(n + .5))


def icono(nombre):
    return f'<svg class="cu-i" aria-hidden="true"><use href="#cu-{nombre}"/></svg>'


def slug(s):
    return re.sub('[^a-z0-9]+', '-', unicodedata.normalize('NFD', s.lower()).encode('ascii', 'ignore').decode()).strip('-')


# Fotos de ejemplo por tema. Una foto solo se repite en una página cuando ya han salido todas las de su banco.
serie = lambda n, a, b: [f'{n}{i}' for i in range(a, b + 1)]
MOTOR = ['lancha1', 'motor2', 'mando3', 'motor1', 'lancha2', 'puente', 'motor3', 'mando1', 'motor6', 'motor5', 'mando2', 'motor8', 'motor4', 'motor7']
PUERTO = ['puerto', 'puerto3', 'puerto7', 'puerto2', 'puerto5', 'puerto8', 'puerto4', 'puerto6', 'puerto9']
MANDO = ['timon', 'timon3', 'compas', 'cabo2', 'timon4', 'sextante', 'cabo1', 'timon2', 'cabo3', 'cubierta1']
VELERO = ['vela2', 'cubierta3', 'velero6', 'catamaran', 'cubierta5', 'velero7', 'vela3', 'cubierta2', 'catamaran4', 'velero1', 'cubierta6', 'velero4', 'vela4', 'cubierta8',
          'catamaran3', 'velero2', 'cubierta7', 'velero3', 'catamaran2', 'cubierta4', 'velero5']
LIGERA = ['vela1', 'optimist', 'ligera2', 'ligera1', 'velero1', 'ligera3', 'velero3']


def mezcla(*listas):
    """Intercala las listas para que en tarjetas seguidas cambie también el tema."""
    return list(dict.fromkeys(f for i in range(max(map(len, listas))) for l in listas for f in l[i:i + 1]))


BANCOS = {'Licencia de Navegación': mezcla(MOTOR, PUERTO), 'PNB': mezcla(MOTOR, MANDO, PUERTO), 'PER': mezcla(MANDO, MOTOR, VELERO, PUERTO), 'Patrón de Yate': mezcla(VELERO, MANDO, PUERTO),
          'Capitán de Yate': mezcla(MANDO, VELERO, PUERTO), 'PER Ampliado': VELERO, 'Prácticas Motor': mezcla(MOTOR, MANDO), 'Prácticas Vela': mezcla(VELERO, LIGERA), 'Prácticas Baleares': VELERO,
          'Radio / ROCA': mezcla(['puente', 'mando3', 'mando1'], MANDO, PUERTO), 'Vela Ligera': LIGERA, 'Vela ligera': LIGERA, 'Catamarán': serie('catamaran', 2, 4) + ['catamaran'],
          'Surf': ['surf5', 'surf9', 'tablas', 'surf1', 'surf4', 'surf8', 'surf3', 'surf7', 'surf2', 'surf6'], 'Paddle surf': ['sup1', 'sup6', 'sup2', 'sup8', 'sup9', 'sup3', 'sup5', 'sup7', 'sup4'],
          'Kitesurf': serie('kite', 1, 3), 'Windsurf': serie('wind', 1, 4), 'Vela': VELERO, 'Travesías y regatas': VELERO, 'Motor y maniobras': mezcla(MOTOR, PUERTO, MANDO)}
banco = lambda c: BANCOS.get(c['especialidad']) or BANCOS.get(c['actividad']) or mezcla(PUERTO, MANDO, MOTOR, VELERO)


def con_foto(c):
    fotos = banco(c)
    return {**c, 'foto': fotos[int(hashlib.sha256(c['id'].encode()).hexdigest(), 16) % len(fotos)]}


# --- Unión de los dos catálogos ---
OFICIALES = {'licencia-de-navegacion', 'pnb', 'per', 'patron-de-yate', 'capitan-de-yate', 'practicas', 'profesional'}
PAGINA_DE = {'Licencia de navegación': 'licencia-de-navegacion', 'PNB': 'pnb', 'PER': 'per', 'Patrón de Yate': 'patron-de-yate', 'Capitán de Yate': 'capitan-de-yate'}
TIPOS = {'completo': 'Completo', 'extras': 'Con vela o travesía', 'teoria': 'Solo teoría', 'practicas': 'Solo prácticas', 'privado': 'Clase privada'}


def une():
    escuelas = []
    for c in AGENTE['cursos']:
        escuelas.append(con_foto({**c, 'fuente': 'escuela'}))
    cubierto = {(c['pagina'], c['provincia']) for c in escuelas}
    propios = []
    for c in DATOS['cursos']:
        if c['pagina'] in OFICIALES:
            practicas = 'Prácticas' in c['titulo'] or c['especialidad'] not in PAGINA_DE
            c = {**c, 'pagina': 'practicas' if practicas else PAGINA_DE[c['especialidad']], 'especialidad': c['especialidad'].replace('Licencia de navegación', 'Licencia de Navegación')}
            # Donde ya hay escuelas del agente, su precio directo sustituye al del portal
            if not practicas and (c['pagina'], c['provincia']) in cubierto:
                continue
        propios.append(con_foto(c))
    orden = lambda c: 3 if not c.get('precio') else 1 if c['fuente'] != 'escuela' else {'completo': 0, 'practicas': 0}.get(c.get('paquete'), 1)
    salida = []
    for pagina in sorted({c['pagina'] for c in escuelas + propios}):
        grupo = sorted((c for c in escuelas + propios if c['pagina'] == pagina), key=orden)
        if pagina not in OFICIALES:
            grupo = [c for c in propios if c['pagina'] == pagina] + [c for c in escuelas if c['pagina'] == pagina]
        else:
            # Alterna escuelas dentro de cada nivel de relevancia
            libre, grupo = grupo, []
            while libre:
                vistas = {c.get('escuela', c['titulo']) for c in grupo[-3:]}
                i = next((i for i, c in enumerate(libre) if orden(c) == orden(libre[0]) and c.get('escuela', c['titulo']) not in vistas), 0)
                grupo.append(libre.pop(i))
        salida += grupo
    return salida


CURSOS = une()


# --- Tarjetas (la misma plantilla está en cursos/app.js) ---
def precio(c):
    if not c.get('precio'):
        return '<b>Precio a consultar</b>'
    antes = {'desde': 'Desde ', 'reserva': 'Inscripción '}.get(c['tipo_precio'], '')
    unidad = UNIDAD.get(c['unidad'])
    return f'<b>{antes}{eur(c["precio"])}</b>' + (f'/{unidad}' if unidad else '')


def tarjeta(c, raiz):
    propia = c['fuente'] == 'escuela'
    lugar = ' · '.join(x for x in ((c['escuela'], c['localidad']) if propia else (c['localidad'], c.get('duracion', '').replace(' ', '\u00a0').replace('-', '\u2011'))) if x)
    etiqueta = TIPOS.get(c.get('paquete')) if c['pagina'] in ('pnb', 'per', 'patron-de-yate', 'capitan-de-yate') or c.get('paquete') in ('privado',) else None
    return (f'<article class="cu-c" id="{c["id"]}"><div class="cu-pic"><img src="{raiz}img/cursos/{c["foto"]}-s.jpg" alt="" loading="lazy" width="560" height="420">{f'<span class="cu-tag">{etiqueta}</span>' if etiqueta else ""}</div>'
            f'<button type="button" class="cu-h" data-f="{c["id"]}" aria-pressed="false" aria-label="Guardar {E(c["titulo"])}">{icono("cor")}</button>'
            f'<h3><a href="{E(c["url"])}" rel="nofollow noopener" target="_blank" data-d="{c["id"]}">{E(c["titulo"])}</a></h3>'
            f'<p>{E(lugar)}</p><p>{precio(c)}</p></article>')


def variadas(lista, uso=None):
    """Cada tarjeta lleva la foto de su banco que hace más que no sale. «uso» comparte la cuenta entre varias listas."""
    uso, salida = {} if uso is None else uso, []
    for c in lista:
        fotos, foto = banco(c), c['foto']
        if foto in uso:
            i = fotos.index(foto)
            foto = min(fotos[i:] + fotos[:i], key=lambda f: uso.get(f, -1))
        uso[foto] = uso['total'] = uso.get('total', 0) + 1
        salida.append({**c, 'foto': foto})
    return salida


# --- Precios ---
def comparables(lista):
    return [c for c in lista if c.get('precio') and not c.get('atipico') and c['unidad'] not in ('barco', 'sin indicar')
            and 'pareja' not in c.get('aviso', '')]


def resumen(lista):
    lista = comparables(lista)
    p = [c['precio'] for c in lista]
    horas = [c['precio'] / c['horas'] for c in lista if c.get('horas')]
    return dict(n=len(p), min=min(p), med=median(p), max=max(p), hora=median(horas) if len(horas) >= 3 else None)


def tabla(filas, con_hora):
    cuerpo = ''.join(
        f'<tr><th scope="row">{E(nombre)}</th><td>{r["n"]}</td><td>{redondo(r["min"])}</td><td><strong>{redondo(r["med"])}</strong></td><td>{redondo(r["max"])}</td>'
        + (f'<td>{redondo(r["hora"]) if r["hora"] else "–"}</td>' if con_hora else '') + '</tr>'
        for nombre, r in filas)
    return ('<div class="cu-tabla"><table><thead><tr><th scope="col">Modalidad</th><th scope="col">Ofertas</th><th scope="col">Más barata</th><th scope="col">Precio mediano</th><th scope="col">Más cara</th>'
            + ('<th scope="col">Mediana por hora</th>' if con_hora else '') + f'</tr></thead><tbody>{cuerpo}</tbody></table></div>')


def de(pagina, *especialidades, actividad=None, prueba=lambda c: True):
    return [c for c in CURSOS if (not pagina or c['pagina'] == pagina) and (not especialidades or c['especialidad'] in especialidades)
            and (not actividad or c['actividad'] == actividad) and prueba(c)]


def lugares(lista, n=5):
    cuenta = {}
    for c in lista:
        cuenta[c['localidad']] = cuenta.get(c['localidad'], 0) + 1
    top = sorted(cuenta.items(), key=lambda x: (-x[1], x[0]))[:n]
    nombres = [f'{k} ({v})' for k, v in top]
    return ', '.join(nombres[:-1]) + ' y ' + nombres[-1], len(cuenta)


# --- Contenido de cada página ---
surf, sup, vela, kw = (de(p) for p in ('surf', 'paddle-surf', 'vela', 'kitesurf-y-windsurf'))
S = {k: resumen(de('surf', k)) for k in ('Grupo', 'Bono / intensivo', 'Clase privada', 'Colegios y grupos')}
U = {k: resumen(de('paddle-surf', k)) for k in ('Grupo', 'Ruta guiada', 'Bono / intensivo')}
ALQ = resumen(de('paddle-surf', 'Material', prueba=lambda c: c.get('horas') and c['horas'] <= 2))
V = {k: resumen(de('vela', k)) for k in ('Vela ligera', 'Perfeccionamiento', 'Fin de semana')}
K = {(a, k): resumen(de('kitesurf-y-windsurf', k, actividad=a)) for a in ('Kitesurf', 'Windsurf') for k in ('Grupo', 'Clase privada')}
# --- Titulaciones: precios de las webs de las escuelas ---
RD = '<a href="https://www.boe.es/buscar/act.php?id=BOE-A-2014-10344">Real Decreto 875/2014</a>'
CLASES = '<a href="https://www.euskadi.eus/web01-tramite/es/contenidos/informacion/clases_titulos_embarcaciones/es_def/index.shtml">Gobierno Vasco, clases de títulos</a>'


def esc(pagina, *paquetes, provincia=None, prueba=lambda c: True):
    return [c for c in CURSOS if c['fuente'] == 'escuela' and c['pagina'] == pagina and (not paquetes or c.get('paquete') in paquetes)
            and (not provincia or c['provincia'] == provincia) and prueba(c)]


def con_precio(lista):
    return [c for c in lista if c.get('precio')]


def n_escuelas(lista):
    return len({c['escuela'] for c in lista})


def cuantas(n, uno, varias):
    return f'{n} {uno if n == 1 else varias}'


def frase(sujeto, lista):
    """«Sujeto cuesta X de mediana…», con lo que permitan los datos."""
    con = con_precio(lista)
    if len(con) >= 3:
        r = resumen(con)
        return (f'{sujeto} cuesta <strong>{redondo(r["med"])} de mediana</strong>. Los precios van de {redondo(r["min"])} a {redondo(r["max"])} en las {r["n"]} ofertas '
                f'de {cuantas(n_escuelas(con), "escuela", "escuelas")} que revisamos el {FECHA_ESC}.')
    if len(con) == 2 and con[0]['precio'] != con[1]['precio']:
        a, b = sorted(c['precio'] for c in con)
        return f'{sujeto} cuesta <strong>entre {redondo(a)} y {redondo(b)}</strong> en las dos ofertas con precio publicado que revisamos el {FECHA_ESC}. El resto de escuelas pide presupuesto.'
    if con:
        return f'{sujeto} cuesta <strong>{redondo(con[0]["precio"])}</strong> en la única oferta con precio publicado que revisamos el {FECHA_ESC}.'
    return f'{sujeto} no tiene precio publicado en las escuelas que revisamos el {FECHA_ESC}: hay que pedir presupuesto.'


def filas_de(*grupos):
    return [(nombre, resumen(lista)) for nombre, lista in grupos if len(con_precio(lista)) >= 3]


def comparativa(lista, con_tipo=False):
    """Tabla escuela por escuela, de más barata a más cara."""
    lista = sorted(lista, key=lambda c: (c.get('precio') is None, c.get('precio') or 0, slug(c['escuela'])))
    if not lista:
        return ''
    filas = ''.join(
        f'<tr><th scope="row"><a href="{E(c["url"])}" rel="nofollow noopener" target="_blank">{E(c["escuela"])}</a></th><td>{E(c["titulo"])}</td><td>{E(c["localidad"])}</td>'
        + (f'<td>{TIPOS.get(c.get("paquete"), "Consultar")}</td>' if con_tipo else f'<td>{E(c["modalidad"])}</td>')
        + f'<td><strong>{("desde " if c["tipo_precio"] == "desde" else "") + eur(c["precio"]) if c.get("precio") else "A consultar"}</strong></td></tr>' for c in lista)
    return ('<div class="cu-tabla cu-compara"><table><thead><tr><th scope="col">Escuela</th><th scope="col">Curso</th><th scope="col">Dónde</th>'
            f'<th scope="col">{"Tipo" if con_tipo else "Formato"}</th><th scope="col">Precio</th></tr></thead><tbody>{filas}</tbody></table></div>')


def sirve(lista):
    """Umbral para publicar una página: datos de varias escuelas, no de una sola."""
    return len(lista) >= 3 and n_escuelas(lista) >= 2 and n_escuelas(con_precio(lista)) >= 2


ITINERARIO = [('licencia-de-navegacion', 'Licencia'), ('pnb', 'PNB'), ('per', 'PER'), ('patron-de-yate', 'Patrón de Yate'), ('capitan-de-yate', 'Capitán de Yate'), ('practicas', 'Prácticas')]


def titulaciones():
    lic = esc('licencia-de-navegacion', 'completo')
    per, pnb, py, cy = (esc(p, 'completo') for p in ('per', 'pnb', 'patron-de-yate', 'capitan-de-yate'))
    motor16 = esc('practicas', prueba=lambda c: c['especialidad'] == 'Prácticas Motor' and c.get('duracion', '').startswith('16'))
    motor8 = esc('practicas', prueba=lambda c: c['especialidad'] == 'Prácticas Motor' and c.get('duracion', '') == '8 horas')
    vela16 = esc('practicas', prueba=lambda c: c['especialidad'] == 'Prácticas Vela' and c.get('duracion', '').startswith('16'))
    baleares = esc('practicas', prueba=lambda c: c['especialidad'] in ('PER', 'PER Ampliado') and c.get('duracion', '').startswith('24'))
    radio12 = esc('practicas', prueba=lambda c: c['especialidad'] == 'Radio / ROCA' and c.get('duracion', '').startswith('12'))
    todas = lambda p: de(p)
    aparte = 'Las tasas de examen, el reconocimiento médico y la expedición del título suelen ir aparte.'
    tres = lambda p: (('Curso completo', esc(p, 'completo')), ('Completo con vela o travesía', esc(p, 'extras')), ('Solo teoría', esc(p, 'teoria')))
    paginas = [
     dict(slug='licencia-de-navegacion', corto='Licencia', nombre='licencia de navegación', foto='lancha1',
      titulo='Licencia de navegación: cursos y precios', title='Licencia de navegación (titulín): precios | Cursos de Barco',
      desc=f'Compara {len(todas("licencia-de-navegacion"))} cursos de licencia de navegación (titulín) en Cursos de Barco: precios de {MES_ESC}, seis horas de formación y qué barco puedes llevar.',
      entrada=frase('El curso de licencia de navegación', lic) + ' Dura seis horas, se hace en un día y no tiene examen.',
      filas=filas_de(('Curso en grupo', lic)), compara=lic,
      nota='No incluye clases privadas ni cursos solo prácticos. Pregunta si la expedición de la licencia está incluida.',
      h_guia='Qué preguntar antes de reservar',
      guia=[('¿Dónde se dan las seis horas?', 'La formación consta de dos horas de teoría y cuatro de prácticas a bordo. Confirma el puerto o embalse, porque algunas escuelas tienen varias sedes.'),
            ('¿La expedición está incluida?', 'Unas escuelas la incluyen y otras la cobran aparte, igual que el certificado médico.'),
            ('¿Cuántos vais a bordo?', 'Con menos alumnos llevarás más tiempo el timón. Compara el grupo máximo además del precio.')],
      faq=[('¿Qué barco puedo llevar con la licencia de navegación?', 'Embarcaciones de recreo de hasta 6 metros de eslora, de día y sin alejarte más de 2 millas de un puerto, marina o lugar de abrigo. También motos náuticas de clase C de menos de 55 CV.'),
           ('¿Es lo mismo que el titulín?', 'Sí, en la práctica. La licencia de navegación sustituyó a la antigua autorización federativa, conocida como titulín, con el Real Decreto 875/2014.'),
           ('¿Me conviene la licencia o el PER?', 'La licencia basta para salir de día cerca de la costa en una lancha pequeña. Con el PER básico puedes llevar barcos a motor de hasta 15 metros y alejarte hasta 12 millas, pero exige aprobar un examen y completar prácticas y curso de radio.')],
      fuentes=f'Atribuciones y horas: <a href="https://www.euskadi.eus/informacion/licencia-de-navegacion/web01-tramite/es/">Gobierno Vasco, Licencia de Navegación</a> y {RD}.'),
     dict(slug='pnb', corto='PNB', nombre='PNB', foto='puente',
      titulo='Cursos de PNB: precios por escuela', title='Cursos de PNB: precios por escuela | Cursos de Barco',
      desc=f'Compara {len(todas("pnb"))} cursos de Patrón para Navegación Básica (PNB) en Cursos de Barco: teoría, prácticas y radio, con precios de {MES_ESC}.',
      entrada=frase('Un curso completo de PNB, con teoría, prácticas y radio,', pnb) + ' ' + aparte,
      filas=filas_de(*tres('pnb')), compara=pnb,
      nota='«Completo» significa teoría, ocho horas de navegación y radio.',
      h_guia='Antes de elegir el PNB',
      guia=[('Compáralo con el PER', 'El PNB se queda en 8 metros y 5 millas. Si crees que querrás más, mira la diferencia de precio con el PER antes de matricularte.'),
            ('Mira qué prácticas incluye', 'Necesitas al menos ocho horas de prácticas de navegación y el curso de radio. Un curso «teórico» no las lleva.'),
            ('La vela va aparte', 'El título básico es a motor. Para llevar veleros hay que sumar las prácticas de vela.')],
      faq=[('¿Qué barco puedo llevar con el PNB?', 'Embarcaciones de recreo a motor de hasta 8 metros de eslora, sin alejarte más de 5 millas de un puerto, marina o lugar de abrigo.'),
           ('¿Cuántas prácticas pide el PNB?', 'Un mínimo de ocho horas de seguridad y navegación. Si añades la habilitación a vela, el total mínimo es de 24 horas.'),
           ('¿El PNB me sirve para el PER?', 'Sí, en parte. Si aprobaste el teórico del PNB, existe un examen complementario de 18 preguntas para llegar al PER.')],
      fuentes=f'Atribuciones y prácticas: {CLASES} y {RD}.', extra=[('del-pnb-al-per/', 'Del PNB al PER')]),
     dict(slug='per', corto='PER', nombre='PER', foto='timon',
      titulo='Cursos de PER: precios por escuela', title='Cursos de PER: precios por escuela | Cursos de Barco',
      desc=f'Compara {len(todas("per"))} cursos de PER en Cursos de Barco: qué incluye cada escuela y cuánto cuesta en {MES_ESC}. Prepara la teoría gratis.',
      entrada=frase('Un curso completo de PER, con teoría, 16 horas de prácticas y radio,', per) + ' ' + aparte,
      filas=filas_de(*tres('per')), compara=per,
      nota='«Completo» significa teoría, 16 horas de prácticas a motor y curso de radio de 12 horas.',
      h_guia='Cómo comparar dos presupuestos del PER',
      guia=[('Separa teoría, prácticas y radio', 'En la vía ordinaria necesitas al menos 16 horas de prácticas de seguridad y navegación y un curso de radio de 12 horas como mínimo. Comprueba si el precio cubre las tres partes.'),
            ('Suma lo que no pone el anuncio', aparte + ' Puedes sumarlo todo en nuestra calculadora de presupuesto.'),
            ('Valora preparar la teoría por tu cuenta', 'Los test, el temario y la carta de esta web son gratis. Si apruebas por libre, solo tendrás que contratar las prácticas y la radio.')],
      faq=[('¿Puedo sacarme el PER sin apuntarme a una escuela para la teoría?', 'Sí. Puedes presentarte por libre al examen teórico. Las prácticas y el curso de radio sí tienes que hacerlos con un centro autorizado.'),
           ('¿Necesito el PNB antes del PER?', 'No. Puedes presentarte directamente al PER. Si ya aprobaste el teórico del PNB, existe un examen complementario de 18 preguntas.'),
           ('¿Qué barco puedo llevar con el PER?', 'A motor, hasta 15 metros de eslora y 12 millas de la costa, además de navegar entre islas en Baleares y en Canarias. Con prácticas adicionales puedes llegar a 24 metros, cruzar entre la península y Baleares o llevar veleros.')],
      fuentes=f'Atribuciones y prácticas: {CLASES} y {RD}.', extra=[('requisitos-per/', 'Calcula tu presupuesto del PER'), ('estudiar-per-por-libre/', 'Estudia el PER por libre')]),
     dict(slug='patron-de-yate', corto='Patrón de Yate', nombre='Patrón de Yate', foto='cubierta3',
      titulo='Cursos de Patrón de Yate: precios por escuela', title='Cursos de Patrón de Yate: precios | Cursos de Barco',
      desc=f'Compara {len(todas("patron-de-yate"))} cursos de Patrón de Yate en Cursos de Barco: teoría, 48 horas de prácticas y precios de {MES_ESC}.',
      entrada=frase('Un curso completo de Patrón de Yate, con teoría y 48 horas de prácticas,', py) + ' ' + aparte,
      filas=filas_de(*tres('patron-de-yate')), compara=py,
      nota='«Completo» significa teoría y 48 horas de prácticas de navegación.',
      h_guia='Qué mirar en un curso de Patrón de Yate',
      guia=[('La travesía', 'De las 48 horas de prácticas, al menos 36 son en travesía, con una guardia de día y otra de noche. Pregunta de dónde sale el barco y qué gastos de a bordo pagas tú.'),
            ('Los compañeros', 'Puede haber hasta nueve alumnos por práctica. Pregunta cuántos seréis.'),
            ('La carta', 'Es la parte que más horas pide. Puedes practicarla gratis en nuestra carta del Estrecho y con exámenes de convocatorias reales.')],
      faq=[('¿Qué permite el título de Patrón de Yate?', 'Gobernar embarcaciones de recreo a motor de hasta 24 metros de eslora, hasta 150 millas de la costa. Con las prácticas de vela, también veleros.'),
           ('¿Cuántas horas de prácticas pide?', 'Un mínimo de 48 horas, 36 de ellas en travesía. Si añades vela, el total mínimo es de 72 horas.')],
      fuentes=f'Atribuciones y prácticas: {CLASES} y {RD}.', extra=[('examenes-patron-de-yate/', 'Exámenes de Patrón de Yate'), ('carta/', 'Practica en la carta del Estrecho')]),
     dict(slug='capitan-de-yate', corto='Capitán de Yate', nombre='Capitán de Yate', foto='sextante',
      titulo='Cursos de Capitán de Yate: precios por escuela', title='Cursos de Capitán de Yate: precios | Cursos de Barco',
      desc=f'Compara {len(todas("capitan-de-yate"))} cursos de Capitán de Yate en Cursos de Barco: teoría, 48 horas de prácticas y precios publicados en {MES_ESC}.',
      entrada=frase('Un curso completo de Capitán de Yate, con teoría y 48 horas de prácticas,', cy) + ' ' + aparte,
      filas=filas_de(*tres('capitan-de-yate')), compara=cy,
      nota='«Completo» significa teoría y 48 horas de prácticas de navegación.',
      h_guia='Qué mirar en un curso de Capitán de Yate',
      guia=[('Las asignaturas', 'Algunas escuelas venden por separado astronomía y navegación, meteorología e inglés. Compara el total.'),
            ('La travesía', 'De las 48 horas de prácticas, al menos 36 son en travesía. Pregunta si el precio cubre combustible, comida y amarres.'),
            ('Pide el presupuesto por escrito', 'Muchas escuelas no publican el precio de este curso. Pide que detallen teoría, prácticas y extras.')],
      faq=[('¿Qué permite el título de Capitán de Yate?', 'Gobernar embarcaciones de recreo a motor de hasta 24 metros de eslora sin límite geográfico. Con las prácticas de vela, también veleros.'),
           ('¿Cuántas horas de prácticas pide?', 'Un mínimo de 48 horas, 36 de ellas en travesía. Si añades vela, el total mínimo es de 72 horas.')],
      fuentes=f'Atribuciones y prácticas: {CLASES} y {RD}.', extra=[('capitan-de-yate-loxodromica/', 'Cálculo de loxodrómica')]),
     dict(slug='practicas', corto='Prácticas y radio', nombre='prácticas náuticas', foto='vela4',
      titulo='Prácticas de navegación, vela y radio', title='Prácticas de PER, PNB, vela y radio: precios | Cursos de Barco',
      desc=f'Prácticas de PER y PNB, habilitación a vela, travesía a Baleares y curso de radio: {len(todas("practicas"))} opciones con precios de {MES_ESC} en Cursos de Barco.',
      entrada=frase('Las 16 horas de prácticas a motor del PER, contratadas por separado,', motor16).replace(' cuesta ', ' cuestan ').replace(' no tiene ', ' no tienen ')
      + ' Son lo que te falta si apruebas la teoría por libre, junto con el curso de radio.',
      filas=filas_de(('Prácticas del PNB a motor, 8 h', motor8), ('Prácticas del PER a motor, 16 h', motor16), ('Curso de radio, 12 h', radio12), ('Habilitación a vela, 16 h', vela16), ('Travesía de 24 h (24 metros y Baleares)', baleares)),
      compara=motor16 + radio12,
      nota='Cada fila compara prácticas de la misma duración.',
      h_guia='Qué prácticas necesitas',
      guia=[('Para el PER', '16 horas de seguridad y navegación y 12 de radio. Pregunta si puedes hacerlas en fin de semana.'),
            ('Para llevar veleros', 'La habilitación a vela se suma a tu título. Se certifica para un título concreto: indica cuál antes de empezar.'),
            ('Para cruzar a Baleares', 'La travesía de 24 horas amplía el PER hasta 24 metros de eslora y permite navegar entre la península y Baleares.')],
      faq=[('¿Puedo hacer las prácticas en una escuela distinta a la de la teoría?', 'Sí. Puedes aprobar el examen por libre y contratar solo las prácticas y la radio en un centro autorizado.'),
           ('¿Las prácticas de vela se pueden combinar?', 'Sí. En el PER, las prácticas básicas y las de vela pueden hacerse juntas, con un total mínimo de 32 horas.')],
      fuentes=f'Prácticas: {CLASES} y {RD}.', extra=[('test-per-gratis/', 'Prueba el test inicial del PER')]),
     dict(slug='profesional', corto='Profesional', nombre='cursos profesionales', foto='puerto5',
      titulo='Cursos profesionales: STCW y PPER', title='Cursos STCW y PPER: escuelas y precios | Cursos de Barco',
      desc=f'Formación básica en seguridad marítima (STCW), buques de pasaje y PPER: {len(todas("profesional"))} cursos comparados por Cursos de Barco en {MES_ESC}.',
      entrada=f'Reunimos {cuantas(len(todas("profesional")), "curso", "cursos")} de {cuantas(n_escuelas(todas("profesional")), "escuela", "escuelas")} para trabajar a bordo: formación básica STCW, buques de pasaje y Patrón Profesional de Embarcaciones de Recreo (PPER). Los revisamos el {FECHA_ESC}.',
      filas=[], compara=todas('profesional'),
      nota='Comprueba con la escuela que el curso está homologado por la Dirección General de la Marina Mercante.',
      h_guia='Antes de matricularte',
      guia=[('Confirma qué certificado te piden', 'Cada puesto exige una combinación distinta. Pregunta a la empresa o naviera antes de pagar un paquete.'),
            ('Pregunta por la homologación', 'Pide el nombre exacto del certificado que recibirás y quién lo expide.'),
            ('Mira las fechas', 'La formación básica puede ocupar unas dos semanas y se da en convocatorias concretas.')],
      faq=[('¿Qué es el PPER?', 'El Patrón Profesional de Embarcaciones de Recreo, un título para trabajar como patrón. Las escuelas de esta selección lo preparan junto con los certificados STCW que exige.')],
      fuentes='', extra=[]),
    ]
    salida = []
    for p in paginas:
        p['cursos'] = todas(p['slug'])
        if not p['cursos']:
            continue
        otras = [(s, n) for s, n in ITINERARIO if s != p['slug'] and de(s)]
        p['enlaces'] = [('../../' + h, n) for h, n in p.pop('extra', [])] + [(f'../{s}/', n) for s, n in otras]
        p['hora'] = False
        p['lugares'] = []
        salida.append(p)
        for prov in sorted({c['provincia'] for c in p['cursos']}):
            lista = esc(p['slug'], provincia=prov)
            if not sirve(lista) or p['slug'] == 'profesional':
                continue
            p['lugares'].append(prov)
            salida.append(local(p, prov, lista))
    return salida


def algunas(nombres, largo=90):
    """Las primeras escuelas que caben en la descripción, que lee Google: nunca se corta a mitad."""
    caben = [n for i, n in enumerate(nombres) if len(', '.join(nombres[:i + 1])) <= largo]
    if len(caben) == len(nombres):
        return ' (' + ', '.join(nombres[:-1]) + ' y ' + nombres[-1] + ')'
    return ', entre ellas ' + (', '.join(caben[:-1]) + ' y ' if len(caben) > 1 else '') + caben[-1] if caben else ''


def local(p, prov, lista):
    nombre = p['nombre']
    con, completos = con_precio(lista), con_precio([c for c in lista if c.get('paquete') == 'completo'])
    precios = [c['precio'] for c in (completos or con) if c.get('paquete') != 'privado']
    n, ne = len(lista), n_escuelas(lista)
    de_que = {'licencia-de-navegacion': 'cursos de licencia de navegación', 'practicas': 'prácticas náuticas'}.get(p['slug'], 'cursos de ' + nombre)
    puertos = list(dict.fromkeys(c['localidad'] for c in lista if c['localidad'] != prov))
    formatos = [m for m in ('Presencial', 'Online', 'Mixto') if any(c['modalidad'] == m for c in lista)]
    barato = min(completos or con, key=lambda c: c['precio'])
    escuelas = sorted({c['escuela'] for c in lista}, key=slug)
    nombres = ', '.join(escuelas[:-1]) + ' y ' + escuelas[-1]
    separa = p['slug'] not in ('licencia-de-navegacion', 'practicas') and bool(completos)
    unico = min(precios) == max(precios)
    rango = redondo(precios[0]) if unico else f'de {redondo(min(precios))} a {redondo(max(precios))}'
    Titulo = de_que[0].upper() + de_que[1:]
    entrada = (f'En {prov} comparamos <strong>{n} {de_que}</strong> de {ne} escuelas. ' + ((('El único curso completo con precio publicado cuesta ' if len(completos) == 1 else 'El curso completo cuesta ') if separa else 'El precio es de ') if unico else ('Los cursos completos van ' if separa else 'Los precios van '))
               + f'{rango}, según lo que publican sus webs. Los revisamos el {FECHA_ESC}.')
    sin = n - len(con)
    return dict(slug=f'{p["slug"]}/{slug(prov)}', padre=p, provincia=prov, corto=prov, nombre=nombre, foto=p['foto'], cursos=lista, hora=False, lugares=[],
      titulo=f'{Titulo} en {prov}', title=f'{ {"licencia-de-navegacion": "Licencia de navegación", "practicas": "Prácticas náuticas"}.get(p["slug"], "Curso de " + nombre) } en {prov}: {ne} escuelas y precios | Cursos de Barco',
      desc=f'Compara {n} {de_que} en {prov} de {ne} escuelas{algunas(escuelas)}. Precios {'desde ' if unico else ''}{rango} en {MES_ESC}, en Cursos de Barco.',
      entrada=entrada, filas=[], compara=lista, con_tipo=p['slug'] not in ('licencia-de-navegacion', 'practicas'),
      nota='Precios publicados por cada escuela, de menor a mayor.' + (f' {cuantas(sin, "curso no publica", "cursos no publican")} su precio.' if sin else ''),
      h_guia=f'Qué encontrarás en {prov}',
      guia=[('Escuelas', E(nombres) + '.')] + ([('Dónde se practica', E(', '.join(puertos[:8])) + (' y otros puertos' if len(puertos) > 8 else '') + '. Confirma el punto de salida: algunas escuelas tienen más de una sede.')] if puertos else [('Dónde se practica', 'Varias escuelas tienen más de una sede. Confirma el embalse o puerto antes de reservar.')])
      + ([('Formatos', 'Teoría ' + ' o '.join(({'Presencial': 'presencial', 'Online': 'online', 'Mixto': 'mixta'}[f] for f in formatos)) + '.')] if len(formatos) > 1 else []),
      faq=[(f'¿Cuál es {"el curso completo" if separa else "la opción"} más {"barato" if separa else "barata"} en {prov}?', f'Entre los que publican precio, {barato["escuela"]}: «{E(barato["titulo"])}» por {eur(barato["precio"])}. Comprueba qué incluye antes de decidir.')],
      fuentes='', enlaces=[(f'../', f'{Titulo} en toda España')] + [(f'../../{s}/', nn) for s, nn in ITINERARIO if s != p['slug'] and de(s)])


# Estas comparaciones aparecen escritas en los textos: si los datos cambian, hay que revisarlos.
assert S['Bono / intensivo']['hora'] < S['Grupo']['hora'] < S['Clase privada']['hora'], 'Revisa los textos de surf'
assert K['Windsurf', 'Grupo']['hora'] < K['Kitesurf', 'Grupo']['hora'], 'Revisa los textos de kitesurf y windsurf'
assert ALQ['med'] < U['Grupo']['med'], 'Revisa los textos de paddle surf'

PAGINAS = titulaciones() + [
 dict(slug='surf', corto='Surf', foto='surf5', cursos=surf,
  titulo='Clases y cursos de surf en España', title='Clases y cursos de surf: precios por zona | Cursos de Barco',
  desc=f'{len(surf)} clases de surf en España comparadas por Cursos de Barco: grupo, bonos y clases privadas, con precio mediano por hora. Revisado en {MES_ANO}.',
  entrada=f'Una clase de surf en grupo cuesta <strong>{redondo(S["Grupo"]["med"])} de mediana</strong> y una privada, {redondo(S["Clase privada"]["med"])}. Por hora, el bono sale a {redondo(S["Bono / intensivo"]["hora"])} y la clase suelta en grupo, a {redondo(S["Grupo"]["hora"])}. Son precios publicados que revisamos el {FECHA}.',
  filas=[('Clase en grupo', S['Grupo']), ('Bono o intensivo', S['Bono / intensivo']), ('Clase privada', S['Clase privada']), ('Colegios y grupos', S['Colegios y grupos'])], hora=True,
  nota='Las clases van de una a cinco horas y media. La mediana por hora solo usa las ofertas que indican su duración.',
  h_guia='Cómo elegir tu primera clase',
  guia=[('Compara por hora, no por clase', 'Un precio bajo puede corresponder a una sesión de una hora y otro más alto a cuatro. La última columna de la tabla los pone al mismo nivel.'),
        ('Si vas varios días, mira el bono', f'En esta selección, la hora en un bono cuesta {redondo(S["Bono / intensivo"]["hora"])} de mediana, frente a {redondo(S["Clase privada"]["hora"])} en clase privada.'),
        ('Pregunta por el grupo y el material', 'Pide el número máximo de alumnos por monitor y confirma que la tabla y el neopreno van incluidos.')],
  faq=[('¿Dónde hay más clases de surf?', f'En nuestra selección destacan {lugares(surf)[0]}. Es el reparto de las ofertas que hemos encontrado, no un censo de escuelas.'),
       ('¿Cuánto cuesta una clase de surf privada?', f'La mediana es de {redondo(S["Clase privada"]["med"])}, con ofertas de {redondo(S["Clase privada"]["min"])} a {redondo(S["Clase privada"]["max"])}. Las más baratas suelen repartir el monitor entre tres o cuatro personas.'),
       ('¿Compensa un bono de surf?', f'Por hora, sí en la mayoría de ofertas que revisamos: {redondo(S["Bono / intensivo"]["hora"])} de mediana frente a {redondo(S["Grupo"]["hora"])} de la clase suelta en grupo.')],
  fuentes='', enlaces=[('../paddle-surf/', 'Clases de paddle surf'), ('../kitesurf-y-windsurf/', 'Kitesurf y windsurf'), ('../', 'Todos los cursos')]),
 dict(slug='paddle-surf', corto='Paddle surf', foto='sup1', cursos=sup,
  titulo='Paddle surf: clases, rutas y alquiler', title='Paddle surf: clases, rutas y alquiler con precios | Cursos de Barco',
  desc=f'Clases de paddle surf, rutas guiadas y alquiler de tablas en {lugares(sup)[1]} localidades. Compara precios de {MES_ANO} en Cursos de Barco.',
  entrada=f'Una clase de paddle surf en grupo cuesta <strong>{redondo(U["Grupo"]["med"])} de mediana</strong> y una ruta guiada, {redondo(U["Ruta guiada"]["med"])}. Alquilar la tabla una o dos horas ronda los {redondo(ALQ["med"])}. Son precios publicados que revisamos el {FECHA}.',
  filas=[('Clase en grupo', U['Grupo']), ('Ruta guiada', U['Ruta guiada']), ('Curso de varios días', U['Bono / intensivo']), ('Alquiler de 1 o 2 horas (por equipo)', ALQ)], hora=False,
  nota='El alquiler se paga por tabla; las clases y rutas, por persona o por sesión.',
  h_guia='¿Clase, ruta o alquiler?',
  guia=[('Clase, si es tu primera vez', 'Aprenderás a subirte, remar y volver a la tabla. Pregunta cuánto dura y si incluye chaleco e invento.'),
        ('Ruta, si ya te mantienes en pie', 'Vas con guía y algunas añaden esnórquel. Confirma la distancia y qué pasa si hay viento.'),
        ('Alquiler, si ya remas con soltura', 'Es la opción más barata. Pide que te indiquen la zona permitida y las condiciones del día.')],
  faq=[('¿Dónde hay más oferta de paddle surf?', f'En nuestra selección destacan {lugares(sup)[0]}. Es el reparto de las ofertas que hemos encontrado, no un censo.'),
       ('¿Cuánto cuesta alquilar una tabla de paddle surf?', f'Entre {redondo(ALQ["min"])} y {redondo(ALQ["max"])} por una o dos horas en las {ALQ["n"]} ofertas que revisamos.'),
       ('¿Cuánto dura una ruta guiada?', 'Las que indican duración van de una hora y media a tres horas.')],
  fuentes='', enlaces=[('../surf/', 'Clases de surf'), ('../kitesurf-y-windsurf/', 'Kitesurf y windsurf'), ('../', 'Todos los cursos')]),
 dict(slug='vela', corto='Vela y travesías', foto='vela2', cursos=vela,
  titulo='Cursos de vela y travesías en velero', title='Cursos de vela y travesías: precios | Cursos de Barco',
  desc=f'Vela ligera, crucero, perfeccionamiento y fines de semana en velero. {len(vela)} opciones con precios de {MES_ANO} en Cursos de Barco.',
  entrada=f'Un curso de vela ligera cuesta <strong>{redondo(V["Vela ligera"]["med"])} de mediana</strong> y uno de perfeccionamiento, {redondo(V["Perfeccionamiento"]["med"])}. Una plaza para navegar un fin de semana en velero ronda los {redondo(V["Fin de semana"]["med"])}. Son precios publicados que revisamos el {FECHA}.',
  filas=[('Vela ligera', V['Vela ligera']), ('Perfeccionamiento en crucero', V['Perfeccionamiento']), ('Fin de semana en velero (por plaza)', V['Fin de semana'])], hora=False,
  nota='La tabla solo incluye modalidades con tres ofertas o más. No suma las que cobran por barco completo.',
  h_guia='Qué tipo de vela te encaja',
  guia=[('Vela ligera, para aprender a sentir el viento', 'Barcos pequeños donde llevas tú la caña desde el primer día. Es la forma más directa de empezar.'),
        ('Crucero, para navegar en equipo', 'Practicas maniobras, trimado y vida a bordo en un velero mayor. Pregunta cuántas personas vais.'),
        ('Travesía, para sumar millas', 'Pagas una plaza en un viaje. Confirma si comida, combustible, amarres y seguro van incluidos.')],
  faq=[('¿Necesito un título para apuntarme a una travesía?', 'Como participante, no suele hacer falta: el responsable del barco es el patrón. Confirma en cada oferta la experiencia que piden.'),
       ('¿Una clase de vela sirve para el PER?', 'No por sí sola. El PER exige aprobar el examen y hacer prácticas en un centro autorizado. Si buscas eso, comprueba que la oferta certifica las prácticas.'),
       ('¿Dónde hay más cursos de vela?', f'En nuestra selección destacan {lugares(vela)[0]}. Es el reparto de las ofertas que hemos encontrado, no un censo.')],
  fuentes='', enlaces=[('../per/', 'Cursos y prácticas del PER'), ('../../carta/', 'Practica en la carta del Estrecho'), ('../', 'Todos los cursos')]),
 dict(slug='kitesurf-y-windsurf', corto='Kite y windsurf', foto='kite1', cursos=kw,
  titulo='Cursos de kitesurf y windsurf', title='Cursos de kitesurf y windsurf: precios | Cursos de Barco',
  desc=f'Compara cursos de kitesurf y windsurf en Tarifa, Fuerteventura y otras zonas de viento con Cursos de Barco. Precios revisados en {MES_ANO}.',
  entrada=f'Una clase de windsurf en grupo cuesta <strong>{redondo(K["Windsurf","Grupo"]["med"])} de mediana</strong>; en kitesurf, el grupo parte de {redondo(K["Kitesurf","Grupo"]["med"])}. La clase privada sube a {redondo(K["Windsurf","Clase privada"]["med"])} en windsurf y {redondo(K["Kitesurf","Clase privada"]["med"])} en kitesurf. Precios revisados el {FECHA}.',
  filas=[('Windsurf en grupo', K['Windsurf', 'Grupo']), ('Windsurf privado', K['Windsurf', 'Clase privada']), ('Kitesurf en grupo', K['Kitesurf', 'Grupo']), ('Kitesurf privado', K['Kitesurf', 'Clase privada'])], hora=True,
  nota='No incluye las clases semiprivadas en las que el anuncio no aclara si el precio es por persona o por pareja.',
  h_guia='Qué confirmar con la escuela',
  guia=[('Qué pasa si no hay viento', 'Las dos actividades dependen del parte. Pregunta si cambian la fecha o devuelven el dinero.'),
        ('Edad y peso mínimos', 'Algunas ofertas los fijan, sobre todo en kitesurf. Míralo antes de reservar para niños.'),
        ('Horas reales y material', 'En kitesurf las ofertas van de una a ocho horas o más. Compara el precio por hora y confirma que el equipo está incluido.')],
  faq=[('¿Qué es más barato para empezar, kitesurf o windsurf?', f'Windsurf, en las ofertas que revisamos: {redondo(K["Windsurf","Grupo"]["hora"])} por hora de mediana en grupo, frente a {redondo(K["Kitesurf","Grupo"]["hora"])} en kitesurf.'),
       ('¿Dónde hay más cursos?', f'En nuestra selección destacan {lugares(kw, 3)[0]}. Es el reparto de las ofertas que hemos encontrado, no un censo de escuelas.')],
  fuentes='', enlaces=[('../surf/', 'Clases de surf'), ('../vela/', 'Cursos de vela'), ('../', 'Todos los cursos')]),
]
NO_ALQ = lambda c: c['tipo'] != 'Alquiler'
CARRUSELES = [
 ('Sácate la licencia de navegación en un día', 'licencia-de-navegacion/', de('licencia-de-navegacion')),
 ('Sácate el PER', 'per/', de('per')),
 ('Clases de surf para estrenarte', 'surf/', de('surf', 'Grupo')),
 ('Prácticas, vela y radio para tu título', 'practicas/', de('practicas')),
 ('Escapadas en velero', 'vela/', de('vela', actividad='Travesías y regatas')),
 ('Paddle surf: clases y rutas guiadas', 'paddle-surf/', de('paddle-surf', prueba=NO_ALQ)),
 ('Aprende a navegar a vela', 'vela/', de('vela', actividad='Vela')),
 ('Viento en Tarifa', 'kitesurf-y-windsurf/?q=tarifa', de('kitesurf-y-windsurf', prueba=lambda c: c['localidad'] == 'Tarifa')),
 ('Canarias, todo el año', '?zona=Canarias', de(None, prueba=lambda c: c['comunidad'] == 'Canarias')),
]

SIMBOLOS = '''<svg width="0" height="0" class="cu-defs" aria-hidden="true"><defs>
<symbol id="cu-lupa" viewBox="0 0 24 24"><circle cx="11" cy="11" r="6.500"/><path d="m16 16 4.500 4.500"/></symbol>
<symbol id="cu-cor" viewBox="0 0 24 24"><path d="M12 20.500C5.500 15.800 2.500 12.300 2.500 8.500a4.900 4.900 0 0 1 9.500-1.700 4.900 4.900 0 0 1 9.500 1.700c0 3.800-3 7.300-9.500 12z"/></symbol>
<symbol id="cu-fil" viewBox="0 0 24 24"><path d="M4 8h9M19 8h1M4 16h1M11 16h9"/><circle cx="16" cy="8" r="2.700"/><circle cx="8" cy="16" r="2.700"/></symbol>
<symbol id="cu-mapa" viewBox="0 0 24 24"><path d="m3 6.500 6-2.500 6 2.500 6-2.500v13.500l-6 2.500-6-2.500-6 2.500zM9 4v13.500M15 6.500V20"/></symbol>
<symbol id="cu-lis" viewBox="0 0 24 24"><path d="M4 6h16M4 12h16M4 18h16"/></symbol>
<symbol id="cu-izq" viewBox="0 0 24 24"><path d="m14.500 6-6 6 6 6"/></symbol><symbol id="cu-der" viewBox="0 0 24 24"><path d="m9.500 6 6 6-6 6"/></symbol>
<symbol id="cu-cer" viewBox="0 0 24 24"><path d="m6 6 12 12M18 6 6 18"/></symbol>
<symbol id="cu-rel" viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.500"/><path d="M12 7v5l3.500 2"/></symbol>
<symbol id="cu-niv" viewBox="0 0 24 24"><path d="M5 19v-5M12 19V9M19 19V4"/></symbol>
<symbol id="cu-cal" viewBox="0 0 24 24"><rect x="4" y="5.500" width="16" height="14.500" rx="2.500"/><path d="M4 10h16M8.500 3.500v4M15.500 3.500v4"/></symbol>
<symbol id="cu-esc" viewBox="0 0 24 24"><path d="M6 21V4M6 5c5-2.500 7 2 12 0v9c-5 2-7-2.500-12 0"/></symbol>
<symbol id="cu-pin" viewBox="0 0 24 24"><path d="M12 21c-5-5-7-8-7-11a7 7 0 0 1 14 0c0 3-2 6-7 11z"/><circle cx="12" cy="10" r="2.500"/></symbol>
</defs></svg>'''
FILTROS = '''<dialog class="cu-fd" id="cu-fd" aria-label="Filtros"><div class="cu-dh"><button type="button" id="cu-fx" aria-label="Cerrar">%s</button>Filtros<span></span></div>
<div class="cu-fb">
<section><h3>Qué buscas</h3><div class="cu-ch" data-k="tipo"><button type="button" data-v="">Todo</button><button type="button" data-v="Curso">Cursos</button><button type="button" data-v="Experiencia">Experiencias</button><button type="button" data-v="Alquiler">Alquiler</button></div></section>
<section><h3>Precio máximo</h3><div class="cu-his" id="cu-his" aria-hidden="true"></div><input id="cu-pmax" type="range" min="0" max="9" step="1" value="9" aria-label="Precio máximo"><div class="cu-pl"><span>Desde 10 €</span><output id="cu-pmo"></output></div></section>
<section><h3>Nivel</h3><div class="cu-ch" data-k="nivel"><button type="button" data-v="">Cualquiera</button><button type="button" data-v="ini">Para empezar</button><button type="button" data-v="int">Intermedio</button><button type="button" data-v="ava">Avanzado o con título</button><button type="button" data-v="ofi">Titulación oficial</button></div></section>
<section><h3>Duración</h3><div class="cu-ch" data-k="dur"><button type="button" data-v="">Cualquiera</button><button type="button" data-v="h">Hasta 3 horas</button><button type="button" data-v="d">Hasta 1 día</button><button type="button" data-v="f">2 a 4 días</button><button type="button" data-v="l">5 días o más</button></div></section>
<section><h3>Teoría</h3><div class="cu-ch" data-k="formato"><button type="button" data-v="">Cualquiera</button><button type="button" data-v="Presencial">Presencial</button><button type="button" data-v="Online">Online</button><button type="button" data-v="Mixto">Mixta</button></div></section>
<section><h3>Precio publicado</h3><div class="cu-ch" data-k="precio"><button type="button" data-v="">Todos</button><button type="button" data-v="si">Solo con precio</button></div></section>
<section><h3>Especialidad</h3><select id="cu-sub" aria-label="Especialidad"></select></section>
</div><div class="cu-ff"><button type="button" class="cu-lk" id="cu-fl0">Quitar todo</button><button type="button" class="cu-b cu-p" id="cu-fok"></button></div></dialog>
<dialog class="cu-dd" id="cu-dlg" aria-labelledby="cu-dt"></dialog>''' % icono('cer')


def armazon(raiz):
    """Cabecera y pie de la web, copiados de una página existente para no duplicarlos."""
    texto = (ROOT/'requisitos-per/index.html').read_text()
    cab = re.search(r'<header class="site-header.*?</header>', texto, re.S)[0]
    pie = re.search(r'<footer class="per-foot">.*?</footer>', texto, re.S)[0]
    cambia = lambda t: re.sub(r' aria-current="[^"]*"', '', t).replace('href="../', f'href="{raiz}').replace('src="../', f'src="{raiz}')
    cab = cambia(cab).replace(f'<a href="{raiz}cursos/">', f'<a href="{raiz}cursos/" aria-current="{{actual}}">')
    return cab, cambia(pie)


def documento(p, cuerpo, raiz, url, foto, datos):
    cab, pie = armazon(raiz)
    cab = cab.replace('{actual}', 'page' if url == BASE + 'cursos/' else 'true')
    cred = ', '.join(dict.fromkeys(f'<a href="https://unsplash.com/@{u}" rel="nofollow noopener">{E(a)}</a>' for a, u, _ in DATOS['fotos'].values()))
    return f'''<!doctype html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{E(p["title"])}</title>
<meta name="description" content="{E(p["desc"])}">
<link rel="icon" href="{raiz}img/cursos-de-barco.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="{raiz}img/cursos-de-barco.png">
<meta property="og:site_name" content="Cursos de Barco">
<meta property="og:locale" content="es_ES">
<meta property="og:title" content="{E(p["title"])}">
<meta property="og:description" content="{E(p["desc"])}">
<meta property="og:image" content="{BASE}img/cursos/{foto}.jpg">
<meta name="twitter:card" content="summary_large_image">
<link rel="canonical" href="{url}">
<meta property="og:type" content="website">
<meta property="og:url" content="{url}">
<link rel="stylesheet" href="{raiz}theme.css">
<link rel="stylesheet" href="{raiz}styles.css">
<link rel="stylesheet" href="{raiz}per/producto.css">
<link rel="stylesheet" href="{raiz}cursos/cursos.css">
<script src="{raiz}cursos/app.js" defer></script>
<script type="application/ld+json">{json.dumps({"@context": "https://schema.org", "@graph": datos}, ensure_ascii=False).replace("</", "<\\/")}</script>
</head>
<body class="cu" data-pagina="{p["padre"]["slug"] if p.get("padre") else p.get("slug", "")}"{f' data-provincia="{E(p["provincia"])}"' if p.get("provincia") else ""}>
<a class="skip-link" href="#contenido">Saltar al contenido</a>
{SIMBOLOS}
{cab}
{cuerpo}
<section class="container cu-aviso"><p>Cursos de Barco compara ofertas publicadas por escuelas y portales. Los precios son orientativos: los de las escuelas se revisaron el {FECHA_ESC} y los de portales, el {FECHA}. La reserva se hace en la web de cada oferta. ¿Es tu escuela? Escríbenos a <a href="mailto:{CORREO}?subject=Ficha%20de%20mi%20escuela">{CORREO}</a> para actualizar o retirar la ficha.</p>
<details><summary>Fotos y mapa</summary><p>Las fotos son de ejemplo y no muestran las escuelas. Autores, en Unsplash: {cred}. Mapa: es-atlas, con datos del Instituto Geográfico Nacional, y Natural Earth.</p></details></section>
{FILTROS}
{pie}
</body>
</html>
'''


def buscador(raiz):
    zonas = ''.join(f'<option>{E(z)}</option>' for z in sorted({c['comunidad'] for c in CURSOS}))
    return f'''<form class="cu-find" id="cu-find" role="search" action="{raiz}cursos/"><label>Qué<input id="cu-q" name="q" type="search" placeholder="Surf, PER…" autocomplete="off"></label><label>Dónde<select id="cu-zona" name="zona"><option value="">Toda España</option>{zonas}</select></label><button aria-label="Buscar">{icono("lupa")}</button></form>'''


def pestanas(raiz, actual):
    enlaces = [('', 'Todo', 'catamaran')] + [(p['slug'] + '/', p['corto'], p['foto']) for p in PAGINAS if not p.get('padre')]
    return ('<div class="cu-sub"><div class="container"><nav class="cu-cats" aria-label="Actividades">'
            + ''.join(f'<a href="{raiz}cursos/{h}"{" aria-current=page" if h.rstrip("/") == actual else ""}><img src="{raiz}img/cursos/{f}-s.jpg" alt="" width="44" height="44">{t}</a>' for h, t, f in enlaces)
            + f'</nav><button type="button" class="cu-b" id="cu-fav" aria-pressed="false" aria-label="Guardados">{icono("cor")}<span id="cu-nfav"></span></button><button type="button" class="cu-b" id="cu-bf">{icono("fil")}<span>Filtros</span></button></div></div>')


def resultados(oculto, tarjetas, titulo):
    return f'''<div id="cu-res"{" hidden" if oculto else ""}><div class="cu-rh"><h2 id="cu-cnt" aria-live="polite">{titulo}</h2><select id="cu-ord" aria-label="Ordenar"><option value="">Relevancia</option><option value="pa">Precio más bajo</option><option value="pd">Precio más alto</option><option value="es">Escuela</option></select></div>
<div class="cu-tags" id="cu-tags"></div>
<div class="cu-lay" id="cu-lay"><div><div class="cu-grid" id="cu-grid">{tarjetas}</div><button type="button" class="cu-b cu-more" id="cu-more" hidden>Mostrar todas</button><div class="cu-nada" id="cu-nada" hidden><h2>Nada por aquí con esos filtros</h2><p>Quita algún filtro o pulsa la lupa para buscar en todas las actividades.</p><button type="button" class="cu-b" id="cu-lim">Quitar filtros</button></div></div><div class="cu-map" id="cu-map" hidden></div></div></div>
<button type="button" class="cu-float" id="cu-bm">Mostrar mapa{icono("mapa")}</button>'''


SIN_ETIQUETAS = lambda t: html.unescape(re.sub(r'<[^>]+>', '', t))


def migas(*pasos):
    return {"@type": "BreadcrumbList", "itemListElement": [{"@type": "ListItem", "position": i, "name": n, "item": u} for i, (n, u) in enumerate(pasos, 1)]}


def faq_datos(faq):
    return {"@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": q, "acceptedAnswer": {"@type": "Answer", "text": SIN_ETIQUETAS(a)}} for q, a in faq]}


def faq_html(faq):
    return '<div class="faq-list">' + ''.join(f'<details{" open" if not i else ""}><summary>{q}</summary><p>{a}</p></details>' for i, (q, a) in enumerate(faq)) + '</div>'


def web(p, url):
    return {"@type": "CollectionPage", "url": url, "name": p['titulo'], "description": p['desc'], "inLanguage": "es", "dateModified": max(DATOS['revisado'], AGENTE['cambiado']),
            "publisher": {"@type": "Organization", "@id": BASE + "#organization", "name": "Cursos de Barco", "url": BASE, "logo": BASE + "img/cursos-de-barco.png"},
            "isPartOf": {"@type": "WebSite", "@id": BASE + "#website", "url": BASE, "name": "Cursos de Barco"}}


def lista_datos(p, url):
    """Course dentro de ItemList, solo con cursos de escuelas identificadas."""
    cursos = [c for c in p['cursos'] if c['fuente'] == 'escuela' and c.get('incluye')]
    if len(cursos) < 3:
        return []
    return [{"@type": "ItemList", "itemListElement": [{"@type": "ListItem", "position": i, "item": {
        "@type": "Course", "url": f'{url}#{c["id"]}', "name": c['titulo'], "description": c['incluye'], "inLanguage": "es",
        "provider": {"@type": "Organization", "name": c['escuela'], "sameAs": '/'.join(c['url'].split('/')[:3]) + '/'}}} for i, c in enumerate(cursos, 1)]}]


def pagina(p):
    padre = p.get('padre')
    raiz, url = '../../../' if padre else '../../', f'{BASE}cursos/{p["slug"]}/'
    miga = f' / <a href="../">{padre["corto"]}</a>' if padre else ''
    precios = (tabla(p['filas'], p['hora']) if p['filas'] else '')
    compara = ''
    if p.get('compara'):
        compara = f'<h3>{"Compara escuela por escuela" if p["filas"] else "Precios escuela por escuela"}</h3>' + comparativa(p['compara'], p.get('con_tipo'))
    sitios = ('<section><h2>Por provincia</h2><p class="per-links">' + ''.join(f'<a href="{slug(x)}/">{p["corto"]} en {x}</a>' for x in p['lugares']) + '</p></section>') if p.get('lugares') else ''
    metodo = '../../#metodo' if padre else '../#metodo'
    cuerpo = f'''<main id="contenido"><section class="container cu-hero"><nav class="guide-trail" aria-label="Ruta de navegación"><a href="{raiz}">Inicio</a> / <a href="{raiz}cursos/">Cursos</a>{miga}</nav>
<h1>{p["titulo"]}</h1><p class="cu-lead">{p["entrada"]}</p>{buscador(raiz)}</section>
{pestanas(raiz, padre["slug"] if padre else p["slug"])}
<div class="container cu-main">{resultados(False, "".join(tarjeta(c, raiz) for c in variadas(p["cursos"])), f'{len(p["cursos"])} opciones')}</div>
<div class="container cu-guia">
<section id="precios"><h2>Cuánto cuesta</h2>{precios}{compara}<p class="cu-nota">{p["nota"]} <a href="{metodo}">Cómo calculamos los precios</a>.</p></section>
{sitios}<section><h2>{p["h_guia"]}</h2><div class="cu-pasos">{"".join(f"<div><h3>{t}</h3><p>{x}</p></div>" for t, x in p["guia"])}</div></section>
<section><h2>Preguntas frecuentes</h2>{faq_html(p["faq"])}{f'<p class="cu-nota">{p["fuentes"]}</p>' if p["fuentes"] else ""}</section>
<p class="per-links">{"".join(f'<a href="{h}">{t}</a>' for h, t in p["enlaces"])}</p></div></main>'''
    pasos = [('Inicio', BASE), ('Cursos', BASE + 'cursos/')] + ([(padre['corto'], f'{BASE}cursos/{padre["slug"]}/')] if padre else []) + [(p['titulo'], url)]
    return documento(p, cuerpo, raiz, url, p['foto'], [web(p, url), migas(*pasos), faq_datos(p['faq']), *lista_datos(p, url)])


def portada():
    raiz, url = '../', BASE + 'cursos/'
    n_loc = len({c['localidad'] for c in CURSOS})
    p = dict(titulo='Cursos náuticos, de vela y de surf en España', title='Cursos náuticos, vela y surf en España | Cursos de Barco',
             desc=f'Compara {len(CURSOS)} cursos y experiencias en {n_loc} localidades con Cursos de Barco: licencia de navegación, PER, vela, surf, paddle surf y kitesurf.')
    completos = [('Licencia de navegación', 'licencia-de-navegacion'), ('Curso completo de PNB', 'pnb'), ('Curso completo de PER', 'per'), ('Curso completo de Patrón de Yate', 'patron-de-yate')]
    filas = filas_de(*((n, esc(s, 'completo')) for n, s in completos)) + [('Clase de surf en grupo', S['Grupo']), ('Clase de paddle surf en grupo', U['Grupo']),
             ('Curso de vela ligera', V['Vela ligera']), ('Clase de windsurf en grupo', K['Windsurf', 'Grupo']), ('Clase de kitesurf en grupo', K['Kitesurf', 'Grupo']), ('Fin de semana en velero (por plaza)', V['Fin de semana'])]
    r_lic, r_per = con_precio(esc('licencia-de-navegacion', 'completo')), con_precio(esc('per', 'completo'))
    titulos = f' Para llevar un barco, la licencia de navegación ronda los {redondo(resumen(r_lic)["med"])} y el PER completo, los {redondo(resumen(r_per)["med"])}.' if len(r_lic) >= 3 and len(r_per) >= 3 else ''
    ne = n_escuelas([c for c in CURSOS if c['fuente'] == 'escuela'])
    baratas = sorted((r['med'], n) for r, n in [(K['Windsurf', 'Grupo'], 'windsurf'), (K['Kitesurf', 'Grupo'], 'kitesurf'), (S['Grupo'], 'surf'), (U['Grupo'], 'paddle surf')])
    uso = {}
    carr = ''.join(f'''<section class="cu-sec"><div class="cu-sh"><h2><a href="{h}">{t}{icono("der")}</a></h2><div class="cu-fl"><button type="button" data-m="-1" aria-label="Anterior" disabled>{icono("izq")}</button><button type="button" data-m="1" aria-label="Siguiente">{icono("der")}</button></div></div><div class="cu-row">{"".join(tarjeta(c, raiz).replace(' id="' + c["id"] + '"', "") for c in variadas(x[:12], uso))}</div></section>''' for t, h, x in CARRUSELES)
    cuerpo = f'''<main id="contenido"><section class="container cu-hero"><h1>{p["titulo"]}</h1><p class="cu-lead">Compara {len(CURSOS)} cursos y experiencias en {n_loc} localidades, desde tu primera ola hasta el título de patrón.</p>{buscador(raiz)}</section>
{pestanas(raiz, "")}
<div class="container cu-main"><div id="cu-home">{carr}<button type="button" class="cu-b cu-more" id="cu-todo">Ver las {len(CURSOS)} opciones</button></div>{resultados(True, "", "")}</div>
<div class="container cu-guia"><section id="precios"><h2>Cuánto cuesta aprender a navegar o a surfear</h2><p>Entre las clases en grupo, la más barata es la de {baratas[0][1]} ({redondo(baratas[0][0])} de mediana), seguida de la de {baratas[1][1]} ({redondo(baratas[1][0])}).{titulos}</p>{tabla(filas, False)}</section>
<section id="metodo"><h2>Cómo calculamos los precios</h2><p>Los precios de titulaciones y prácticas salen de las webs de {ne} escuelas, revisadas el {FECHA_ESC}. Los de surf, paddle surf, vela y kitesurf vienen sobre todo de portales, revisados el {FECHA}. En los cursos completos solo comparamos los que incluyen teoría y todas las prácticas obligatorias. El precio mediano deja la mitad de las ofertas por debajo y la otra mitad por encima, así que un anuncio muy caro no lo distorsiona. Solo damos cifras con tres ofertas o más y apartamos las que cobran por barco completo o no aclaran la unidad. Es una selección, no un censo: sirve para orientarte, no como tarifa oficial.</p></section></div></main>'''
    return documento(p, cuerpo, raiz, url, 'vela2', [web(p, url), migas(('Inicio', BASE), ('Cursos', url))])


def main():
    (ROOT/'cursos/index.html').write_text(portada())
    # Las páginas locales que dejan de cumplir el mínimo se borran
    vigentes = {p['slug'] for p in PAGINAS}
    for f in (ROOT/'cursos').rglob('index.html'):
        s = f.parent.relative_to(ROOT/'cursos').as_posix()
        if s != '.' and s not in vigentes:
            f.unlink()
            f.parent.rmdir() if not any(f.parent.iterdir()) else None
    for p in PAGINAS:
        carpeta = ROOT/'cursos'/p['slug']
        carpeta.mkdir(parents=True, exist_ok=True)
        (carpeta/'index.html').write_text(pagina(p))
    mapa = ROOT/'sitemap.xml'
    texto = re.sub(r'  <url><loc>' + re.escape(BASE) + r'cursos/.*?</url>\n', '', mapa.read_text())
    ultima = lambda s: max(DATOS['revisado'], AGENTE['cambiado']) if not s or s.split('/')[0] in OFICIALES else DATOS['revisado']
    nuevas = ''.join(f'  <url><loc>{BASE}cursos/{s}</loc><lastmod>{ultima(s)}</lastmod></url>\n' for s in [''] + [p['slug'] + '/' for p in PAGINAS])
    mapa.write_text(texto.replace('</urlset>', nuevas + '</urlset>'))
    datos = dict(revisado=DATOS['revisado'], bancos={c['actividad'] + c['especialidad']: banco(c) for c in CURSOS}, cursos=[{k: v for k, v in c.items() if k not in ('atipico', 'verificar')} for c in CURSOS])
    (ROOT/'cursos/datos.json').write_text(json.dumps(datos, ensure_ascii=False, separators=(',', ':')) + '\n')
    print(len(CURSOS), 'opciones en', len(PAGINAS) + 1, 'páginas')


if __name__ == '__main__':
    main()
