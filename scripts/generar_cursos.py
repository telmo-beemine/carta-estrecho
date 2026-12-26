"""Genera las páginas de /cursos/ a partir de data/cursos.json.

Uso: python3 scripts/generar_cursos.py
Edita data/cursos.json (y la fecha "revisado") y vuelve a ejecutarlo. Los precios,
las tablas y los recuentos de los textos se calculan solos.
"""
import html
import json
import re
from pathlib import Path
from statistics import median

ROOT = Path(__file__).resolve().parents[1]
BASE = 'https://cursosdebarco.com/'
DATOS = json.loads((ROOT/'data/cursos.json').read_text())
CURSOS = DATOS['cursos']
MESES = 'enero febrero marzo abril mayo junio julio agosto septiembre octubre noviembre diciembre'.split()
ANO, MES, DIA = DATOS['revisado'].split('-')
FECHA = f'{int(DIA)} de {MESES[int(MES)-1]} de {ANO}'
MES_ANO = f'{MESES[int(MES)-1]} de {ANO}'
CORREO = 'info@cursosdebarco.com'
E = lambda s: html.escape(str(s), quote=True)
UNIDAD = {'persona': 'persona', 'plaza': 'plaza', 'sesión': 'sesión', 'día': 'día', 'equipo': 'equipo', 'barco': 'barco'}


def eur(n):
    return f'{n:,.0f}'.replace(',', '.') + ' €' if n >= 10 and n == int(n) else (f'{n:,.1f}' if n < 100 else f'{n:,.0f}').replace(',', ' ').replace('.', ',').replace(' ', '.') + ' €'


def redondo(n):
    return eur(int(n + .5))


def icono(nombre):
    return f'<svg class="cu-i" aria-hidden="true"><use href="#cu-{nombre}"/></svg>'


# --- Tarjetas (la misma plantilla está en cursos/app.js) ---
def precio(c):
    if not c.get('precio'):
        return '<b>Precio a consultar</b>'
    antes = {'desde': 'Desde ', 'reserva': 'Inscripción '}.get(c['tipo_precio'], '')
    unidad = UNIDAD.get(c['unidad'])
    return f'<b>{antes}{eur(c["precio"])}</b>' + (f'/{unidad}' if unidad else '')


def tarjeta(c, raiz):
    lugar = ' · '.join(x for x in (c['localidad'], c.get('duracion', '').replace(' ', '\u00a0').replace('-', '\u2011')) if x)
    return (f'<article class="cu-c" id="{c["id"]}"><div class="cu-pic"><img src="{raiz}img/cursos/{c["foto"]}-s.jpg" alt="" loading="lazy" width="560" height="420"></div>'
            f'<button type="button" class="cu-h" data-f="{c["id"]}" aria-pressed="false" aria-label="Guardar {E(c["titulo"])}">{icono("cor")}</button>'
            f'<h3><a href="{E(c["url"])}" rel="nofollow noopener" target="_blank" data-d="{c["id"]}">{E(c["titulo"])}</a></h3>'
            f'<p>{E(lugar)}</p><p>{precio(c)}</p></article>')


def variadas(lista):
    """Evita la misma foto en tarjetas seguidas."""
    grupos = {}
    for c in CURSOS:
        grupos.setdefault((c['actividad'], c['especialidad']), [])
        if c['foto'] not in grupos[c['actividad'], c['especialidad']]:
            grupos[c['actividad'], c['especialidad']].append(c['foto'])
    ultimas, salida = [], []
    for c in lista:
        if c['foto'] in ultimas:
            otra = next((f for f in grupos[c['actividad'], c['especialidad']] if f not in ultimas), None)
            c = {**c, 'foto': otra} if otra else c
        ultimas = [c['foto'], *ultimas][:2]
        salida.append(c)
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
lic, per, surf, sup, vela, kw = (de(p) for p in ('licencia-de-navegacion', 'per', 'surf', 'paddle-surf', 'vela', 'kitesurf-y-windsurf'))
L = resumen(lic)
P = {k: resumen(de('per', k)) for k in ('PER', 'PNB', 'Patrón de Yate', 'Capitán de Yate', 'Atraques y maniobras')}
S = {k: resumen(de('surf', k)) for k in ('Grupo', 'Bono / intensivo', 'Clase privada', 'Colegios y grupos')}
U = {k: resumen(de('paddle-surf', k)) for k in ('Grupo', 'Ruta guiada', 'Bono / intensivo')}
ALQ = resumen(de('paddle-surf', 'Material', prueba=lambda c: c.get('horas') and c['horas'] <= 2))
V = {k: resumen(de('vela', k)) for k in ('Vela ligera', 'Perfeccionamiento', 'Fin de semana')}
K = {(a, k): resumen(de('kitesurf-y-windsurf', k, actividad=a)) for a in ('Kitesurf', 'Windsurf') for k in ('Grupo', 'Clase privada')}
cortas = sum(1 for c in lic if c.get('horas') and c['horas'] < 6)
por_zona = [(z, de('licencia-de-navegacion', prueba=lambda c, z=z: c['comunidad'] == z)) for z in sorted({c['comunidad'] for c in lic})]

# Estas comparaciones aparecen escritas en los textos: si los datos cambian, hay que revisarlos.
assert S['Bono / intensivo']['hora'] < S['Grupo']['hora'] < S['Clase privada']['hora'], 'Revisa los textos de surf'
assert K['Windsurf', 'Grupo']['hora'] < K['Kitesurf', 'Grupo']['hora'], 'Revisa los textos de kitesurf y windsurf'
assert ALQ['med'] < U['Grupo']['med'], 'Revisa los textos de paddle surf'

PAGINAS = [
 dict(slug='licencia-de-navegacion', corto='Licencia', foto='lancha1', cursos=lic,
  titulo='Licencia de navegación: cursos y precios', title='Licencia de navegación (titulín): precios | Cursos de Barco',
  desc=f'Compara {len(lic)} cursos de licencia de navegación en España con Cursos de Barco: precio mediano de {redondo(L["med"])}, seis horas de formación y qué barco puedes llevar.',
  entrada=f'Inscribirse en un curso de licencia de navegación cuesta <strong>{redondo(L["med"])} de mediana</strong>, según las {L["n"]} ofertas con precio comparable que revisamos el {FECHA}. La más barata está en {redondo(L["min"])} y la más cara en {redondo(L["max"])}. Se hace en un día.',
  filas=[('Toda España', L)] + [(z, resumen(x)) for z, x in por_zona if len(comparables(x)) >= 3], hora=False,
  nota='El importe es el que cada anuncio pide para inscribirse. Pregunta si es el total y si incluye la expedición de la licencia.',
  h_guia='Qué preguntar antes de reservar',
  guia=[('¿Dónde se dan las seis horas?', f'La formación consta de dos horas de teoría y cuatro de prácticas a bordo. {cortas} de las {len(lic)} ofertas anuncian menos de seis horas en el calendario. Puede que la teoría vaya aparte: pide que te lo confirmen.'),
        ('¿La expedición está incluida?', 'Pregunta quién emite la licencia, cuánto tarda y si hay que pagarla aparte.'),
        ('¿Cuántos vais a bordo?', 'Con menos alumnos llevarás más tiempo el timón. Compara el grupo máximo además del precio.')],
  faq=[('¿Qué barco puedo llevar con la licencia de navegación?', 'Embarcaciones de recreo de hasta 6 metros de eslora, de día y sin alejarte más de 2 millas de un puerto, marina o lugar de abrigo. También motos náuticas de clase C de menos de 55 CV.'),
       ('¿Es lo mismo que el titulín?', 'Sí, en la práctica. La licencia de navegación sustituyó a la antigua autorización federativa, conocida como titulín, con el Real Decreto 875/2014.'),
       ('¿Me conviene la licencia o el PER?', 'La licencia basta para salir de día cerca de la costa en una lancha pequeña. Con el PER básico puedes llevar barcos a motor de hasta 15 metros y alejarte hasta 12 millas, pero exige aprobar un examen y completar prácticas y curso de radio.')],
  fuentes='Atribuciones y horas: <a href="https://www.euskadi.eus/informacion/licencia-de-navegacion/web01-tramite/es/">Gobierno Vasco, Licencia de Navegación</a> y <a href="https://www.boe.es/buscar/act.php?id=BOE-A-2014-10344">Real Decreto 875/2014</a>.',
  enlaces=[('../../requisitos-per/', 'Requisitos y coste del PER'), ('../../test-per-gratis/', 'Prueba el test inicial del PER'), ('../per/', 'Cursos de PER y PNB')]),
 dict(slug='per', corto='PER y Yate', foto='compas', cursos=per,
  titulo='Cursos y prácticas de PER, PNB y Patrón de Yate', title='Cursos y prácticas del PER: precios | Cursos de Barco',
  desc=f'Cursos de PER, PNB, Patrón y Capitán de Yate con precios de {MES_ANO}. Mira qué incluye cada oferta y prepara la teoría gratis en Cursos de Barco.',
  entrada=f'Un curso de PER cuesta <strong>{redondo(P["PER"]["med"])} de mediana</strong>, pero los anuncios van de {redondo(P["PER"]["min"])} a {redondo(P["PER"]["max"])} porque no venden lo mismo: unos solo dan teoría y otros suman prácticas. Son {P["PER"]["n"]} ofertas comparables, revisadas el {FECHA}.',
  filas=[(k, r) for k, r in P.items()], hora=False,
  nota='Hay cursos teóricos, prácticas sueltas y paquetes completos en la misma fila. Compara lo que incluye cada uno antes que el precio.',
  h_guia='Cómo comparar dos presupuestos del PER',
  guia=[('Separa teoría, prácticas y radio', 'En la vía ordinaria necesitas al menos 16 horas de prácticas de seguridad y navegación y un curso de radio de 12 horas como mínimo. Comprueba si el precio cubre las tres partes.'),
        ('Suma lo que no pone el anuncio', 'Tasa de examen, reconocimiento psicofísico y expedición del título suelen ir aparte. Puedes sumarlo todo en nuestra calculadora de presupuesto.'),
        ('Valora preparar la teoría por tu cuenta', 'Los test, el temario y la carta de esta web son gratis. Si apruebas por libre, solo tendrás que contratar las prácticas y la radio.')],
  faq=[('¿Puedo sacarme el PER sin apuntarme a una escuela para la teoría?', 'Sí. Puedes presentarte por libre al examen teórico. Las prácticas y el curso de radio sí tienes que hacerlos con un centro autorizado.'),
       ('¿Necesito el PNB antes del PER?', 'No. Puedes presentarte directamente al PER. Si ya aprobaste el teórico del PNB, existe un examen complementario de 18 preguntas.'),
       ('¿Cuánto cuesta el PNB?', f'La mediana de las {P["PNB"]["n"]} ofertas de PNB que revisamos es de {redondo(P["PNB"]["med"])}, entre {redondo(P["PNB"]["min"])} y {redondo(P["PNB"]["max"])}.')],
  fuentes='Requisitos del título: <a href="https://www.boe.es/buscar/act.php?id=BOE-A-2014-10344">Real Decreto 875/2014</a>.',
  enlaces=[('../../requisitos-per/', 'Calcula tu presupuesto del PER'), ('../../estudiar-per-por-libre/', 'Plan de estudio de cuatro semanas'), ('../../examenes-patron-de-yate/', 'Exámenes de Patrón de Yate')]),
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
 ('Sácate la licencia de navegación en un día', 'licencia-de-navegacion/', lic),
 ('Clases de surf para estrenarte', 'surf/', de('surf', 'Grupo')),
 ('PER, PNB y Patrón de Yate', 'per/', de('per', actividad='Titulaciones náuticas')),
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
<section><h3>Modalidad</h3><select id="cu-sub" aria-label="Modalidad"></select></section>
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
<body class="cu" data-pagina="{p.get("slug", "")}">
<a class="skip-link" href="#contenido">Saltar al contenido</a>
{SIMBOLOS}
{cab}
{cuerpo}
<section class="container cu-aviso"><p>Cursos de Barco compara ofertas publicadas por otras webs. Los precios son orientativos, se revisaron el {FECHA} y la reserva se hace en la web de cada oferta. ¿Es tu escuela? Escríbenos a <a href="mailto:{CORREO}?subject=Ficha%20de%20mi%20escuela">{CORREO}</a> para actualizar o retirar la ficha.</p>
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
    enlaces = [('', 'Todo', 'catamaran')] + [(p['slug'] + '/', p['corto'], p['foto']) for p in PAGINAS]
    return ('<div class="cu-sub"><div class="container"><nav class="cu-cats" aria-label="Actividades">'
            + ''.join(f'<a href="{raiz}cursos/{h}"{" aria-current=page" if h.rstrip("/") == actual else ""}><img src="{raiz}img/cursos/{f}-s.jpg" alt="" width="44" height="44">{t}</a>' for h, t, f in enlaces)
            + f'</nav><button type="button" class="cu-b" id="cu-fav" aria-pressed="false" aria-label="Guardados">{icono("cor")}<span id="cu-nfav"></span></button><button type="button" class="cu-b" id="cu-bf">{icono("fil")}<span>Filtros</span></button></div></div>')


def resultados(oculto, tarjetas, titulo):
    return f'''<div id="cu-res"{" hidden" if oculto else ""}><div class="cu-rh"><h2 id="cu-cnt" aria-live="polite">{titulo}</h2><select id="cu-ord" aria-label="Ordenar"><option value="">Relevancia</option><option value="pa">Precio más bajo</option><option value="pd">Precio más alto</option></select></div>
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
    return {"@type": "CollectionPage", "url": url, "name": p['titulo'], "description": p['desc'], "inLanguage": "es", "dateModified": DATOS['revisado'],
            "isPartOf": {"@type": "WebSite", "@id": BASE + "#website", "url": BASE, "name": "Cursos de Barco"}}


def pagina(p):
    raiz, url = '../../', f'{BASE}cursos/{p["slug"]}/'
    cuerpo = f'''<main id="contenido"><section class="container cu-hero"><nav class="guide-trail" aria-label="Ruta de navegación"><a href="{raiz}">Inicio</a> / <a href="../">Cursos</a></nav>
<h1>{p["titulo"]}</h1><p class="cu-lead">{p["entrada"]}</p>{buscador(raiz)}</section>
{pestanas(raiz, p["slug"])}
<div class="container cu-main">{resultados(False, "".join(tarjeta(c, raiz) for c in variadas(p["cursos"])), f'{len(p["cursos"])} opciones')}</div>
<div class="container cu-guia">
<section id="precios"><h2>Cuánto cuesta</h2>{tabla(p["filas"], p["hora"])}<p class="cu-nota">{p["nota"]} <a href="../#metodo">Cómo calculamos los precios</a>.</p></section>
<section><h2>{p["h_guia"]}</h2><div class="cu-pasos">{"".join(f"<div><h3>{t}</h3><p>{x}</p></div>" for t, x in p["guia"])}</div></section>
<section><h2>Preguntas frecuentes</h2>{faq_html(p["faq"])}{f'<p class="cu-nota">{p["fuentes"]}</p>' if p["fuentes"] else ""}</section>
<p class="per-links">{"".join(f'<a href="{h}">{t}</a>' for h, t in p["enlaces"])}</p></div></main>'''
    datos = [web(p, url), migas(('Inicio', BASE), ('Cursos', BASE + 'cursos/'), (p['titulo'], url)), faq_datos(p['faq'])]
    return documento(p, cuerpo, raiz, url, p['foto'], datos)


def portada():
    raiz, url = '../', BASE + 'cursos/'
    n_loc = len({c['localidad'] for c in CURSOS})
    p = dict(titulo='Cursos náuticos, de vela y de surf en España', title='Cursos náuticos, vela y surf en España | Cursos de Barco',
             desc=f'Compara {len(CURSOS)} cursos y experiencias en {n_loc} localidades con Cursos de Barco: licencia de navegación, PER, vela, surf, paddle surf y kitesurf.')
    filas = [('Licencia de navegación', L), ('Curso de PER', P['PER']), ('Clase de surf en grupo', S['Grupo']), ('Clase de paddle surf en grupo', U['Grupo']),
             ('Curso de vela ligera', V['Vela ligera']), ('Clase de windsurf en grupo', K['Windsurf', 'Grupo']), ('Clase de kitesurf en grupo', K['Kitesurf', 'Grupo']), ('Fin de semana en velero (por plaza)', V['Fin de semana'])]
    baratas = sorted((r['med'], n) for r, n in [(K['Windsurf', 'Grupo'], 'windsurf'), (K['Kitesurf', 'Grupo'], 'kitesurf'), (S['Grupo'], 'surf'), (U['Grupo'], 'paddle surf')])
    carr = ''.join(f'''<section class="cu-sec"><div class="cu-sh"><h2><a href="{h}">{t}{icono("der")}</a></h2><div class="cu-fl"><button type="button" data-m="-1" aria-label="Anterior" disabled>{icono("izq")}</button><button type="button" data-m="1" aria-label="Siguiente">{icono("der")}</button></div></div><div class="cu-row">{"".join(tarjeta(c, raiz).replace(' id="' + c["id"] + '"', "") for c in variadas(x[:12]))}</div></section>''' for t, h, x in CARRUSELES)
    cuerpo = f'''<main id="contenido"><section class="container cu-hero"><h1>{p["titulo"]}</h1><p class="cu-lead">Compara {len(CURSOS)} cursos y experiencias en {n_loc} localidades, desde tu primera ola hasta el título de patrón.</p>{buscador(raiz)}</section>
{pestanas(raiz, "")}
<div class="container cu-main"><div id="cu-home">{carr}<button type="button" class="cu-b cu-more" id="cu-todo">Ver las {len(CURSOS)} opciones</button></div>{resultados(True, "", "")}</div>
<div class="container cu-guia"><section id="precios"><h2>Cuánto cuesta aprender a navegar o a surfear</h2><p>Entre las clases en grupo, la más barata es la de {baratas[0][1]} ({redondo(baratas[0][0])} de mediana), seguida de la de {baratas[1][1]} ({redondo(baratas[1][0])}). La licencia de navegación ronda los {redondo(L["med"])}.</p>{tabla(filas, False)}</section>
<section id="metodo"><h2>Cómo calculamos los precios</h2><p>Reunimos ofertas públicas de portales y escuelas y las revisamos el {FECHA}. El precio mediano deja la mitad de las ofertas por debajo y la otra mitad por encima, así que un anuncio muy caro no lo distorsiona. Solo damos cifras con tres ofertas o más y apartamos las que cobran por barco completo o no aclaran la unidad. Es una selección, no un censo: sirve para orientarte, no como tarifa oficial.</p></section></div></main>'''
    return documento(p, cuerpo, raiz, url, 'vela2', [web(p, url), migas(('Inicio', BASE), ('Cursos', url))])


def main():
    (ROOT/'cursos/index.html').write_text(portada())
    for p in PAGINAS:
        carpeta = ROOT/'cursos'/p['slug']
        carpeta.mkdir(exist_ok=True)
        (carpeta/'index.html').write_text(pagina(p))
    mapa = ROOT/'sitemap.xml'
    texto = re.sub(r'  <url><loc>' + re.escape(BASE) + r'cursos/.*?</url>\n', '', mapa.read_text())
    nuevas = ''.join(f'  <url><loc>{BASE}cursos/{s}</loc><lastmod>{DATOS["revisado"]}</lastmod></url>\n' for s in [''] + [p['slug'] + '/' for p in PAGINAS])
    mapa.write_text(texto.replace('</urlset>', nuevas + '</urlset>'))
    print(len(CURSOS), 'opciones en', len(PAGINAS) + 1, 'páginas')


if __name__ == '__main__':
    main()
