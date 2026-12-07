"""Lectura de los formatos de examen PER de las administraciones."""
import hashlib
import re
import unicodedata
from datetime import date

BLOQUES = [
    ('Nomenclatura náutica', 4), ('Elementos de amarre y fondeo', 2),
    ('Seguridad', 4), ('Legislación', 2), ('Balizamiento', 5), ('RIPA', 10),
    ('Maniobra y navegación', 2), ('Emergencias en la mar', 3),
    ('Meteorología', 4), ('Teoría de la navegación', 5), ('Carta náutica', 4),
]
MATERIAS = [nombre for nombre, cantidad in BLOQUES for _ in range(cantidad)]
MESES = 'enero febrero marzo abril mayo junio julio agosto septiembre octubre noviembre diciembre'.split()
TODAS = set(range(1, 46))
OPCION = re.compile(r'^([a-dA-D])(?:\s*[).:-]\s*|\s+)(.+)')
PREGUNTA = re.compile(r'^(\d{1,2})(?:\s*\.[\s\-–]*|[)º-]\s*|\s+)(.+)')
CABECERAS = {'nomenclatura nautica', 'elementos de amarre y fondeo', 'amarre y fondeo',
             'seguridad', 'seguridad en la mar', 'legislacion', 'balizamiento', 'reglamento (ripa)',
             'reglamento para prevenir abordajes', 'ripa', 'maniobra y navegacion', 'maniobra',
             'emergencias en la mar', 'meteorologia', 'teoria de la navegacion', 'teoria de navegacion',
             'carta de navegacion', 'carta de navegacion nautica', 'ejercicios de carta'}


def normal(texto):
    return ''.join(c for c in unicodedata.normalize('NFKD', texto.lower()) if not unicodedata.combining(c))


def exigir(condicion, mensaje):
    if not condicion:
        raise ValueError(mensaje)


def convocatoria(texto):
    texto = normal(texto)
    fecha = re.search(r'\b(\d{2})/(\d{2})/(20\d{2})\b', texto)
    if fecha:
        return fecha[3] + '-' + fecha[2]
    anios = set(re.findall(r'(?<!\d)20\d{2}(?!\d)', texto))
    meses = [i for i, mes in enumerate(MESES, 1) if mes in texto]
    exigir(len(anios) == len(meses) == 1, 'Convocatoria sin fecha inequívoca')
    return f'{anios.pop()}-{meses[0]:02}'


def huella(preguntas):
    # Dos modelos que sólo permutan filas u opciones representan el mismo intento.
    filas = [normal(' '.join([q['enunciado'], *sorted(q['opciones'])])).strip() for q in preguntas]
    return hashlib.sha256('\n'.join(sorted(filas)).encode()).hexdigest()


def leer_preguntas(paginas, region):
    filas = []
    actual = None
    for pagina, texto in paginas:
        for linea in texto.splitlines():
            linea = linea.strip()
            limpia = normal(linea).strip(' .')
            if not linea or limpia in CABECERAS or limpia.startswith(('subdireccion general', 'area funcional', '• ut')):
                continue
            if region == 'cataluna':
                if limpia.startswith(('generalitat de', 'departament ', 'alimentacio i ', 'direccio general',
                                      'i pesca sostenible', 'escola de capacitacio', 'carrer del mediterrani',
                                      '43860 ', 'tel.:', 'fax:', 'http', 'pesca i alimentacio', 'clau / clave')) or 'espai reservat' in limpia:
                    continue
            if region == 'valencia' and linea.isupper() and len(filas) and len(filas[-1]['opciones']) == 4:
                if not PREGUNTA.match(linea) and not OPCION.match(linea):
                    continue
            m = PREGUNTA.match(linea)
            if m and int(m[1]) == len(filas) + 1 and (actual is None or len(actual['opciones']) == 4):
                if region != 'madrid' or m[2][0].isupper() or m[2][0] in '¿¡"«':
                    actual = dict(numero=int(m[1]), bloque=MATERIAS[len(filas)], enunciado=m[2],
                                  opciones=[], pagina=pagina)
                    filas.append(actual)
                    continue
            if actual is None:
                continue
            m = OPCION.match(linea)
            if m and (linea[1] in ').' or (region == 'valencia' and m[1].isupper())):
                indice = 'abcd'.index(m[1].lower())
                if indice == len(actual['opciones']):
                    actual['opciones'].append(m[2])
                    continue
                if linea[1] in ').':
                    raise ValueError(f'Opciones fuera de orden en la pregunta {actual["numero"]}')
            if actual['opciones']:
                actual['opciones'][-1] += ' ' + linea
            else:
                actual['enunciado'] += ' ' + linea
    exigir(len(filas) == 45 and all(len(q['opciones']) == len(set(q['opciones'])) == 4 for q in filas),
           'El cuadernillo no contiene 45 preguntas con cuatro alternativas distintas')
    return filas


def clave_texto(texto):
    pares = re.findall(r'(?m)^\s*(\d{1,2})\s*[.):-]?\s+([A-D])\s*$', texto, re.I)
    clave = {int(n): 'ABCD'.index(a.upper()) for n, a in pares}
    exigir(len(pares) == 45 and set(clave) == TODAS, 'Plantilla incompleta, ambigua o con anulaciones')
    return clave


def ficha(region, organismo, periodo, modelo, urls, filas, clave, provisional=False):
    exigir(set(clave) == TODAS, 'Faltan soluciones')
    slug = dict(madrid='dgmm-madrid', cataluna='gencat', valencia='gva', andalucia='junta')[region]
    identidad = f'per-{slug}-{periodo}-{modelo.lower()}'
    for q in filas:
        q.update(id=f'{identidad}-{q["numero"]:02}', respuesta_correcta=clave[q['numero']])
    return dict(id=identidad, titulo=f'PER · {organismo} · {periodo} · Modelo {modelo}',
                modalidad='PER completo', convocatoria=periodo, lugar=organismo, modelo=modelo,
                duracion_minutos=90, preguntas=filas,
                fuente=dict(organismo=organismo, cuadernillo=urls[0], plantilla=urls[1],
                            consulta=date.today().isoformat(), provisional=provisional,
                            atribucion='Enunciados, opciones y respuestas procedentes de la convocatoria. Explicaciones didácticas de la plataforma.'))


def madrid(libro, solucion, urls):
    encabezado = re.compile(r'examen de patron\.? de embarcaciones de recreo')
    codigo = re.compile(r'codigo (?:de )?test\s+(\d+)', re.I)
    claves = {}
    for i, p in enumerate(solucion.pages, 1):
        texto = normal(p.extract_text() or '')
        if encabezado.search(texto) and (m := codigo.search(texto)):
            if 'pnb liberado' in texto or not re.search(r'(?m)^1\s+[a-d]\s*$', texto):
                continue  # PER complementario
            periodo = convocatoria(texto + ' ' + urls[1].split('/')[-1])
            k = m[1].zfill(2)
            exigir(k not in claves, 'Dos plantillas completas para el mismo modelo')
            claves[k] = (clave_texto(texto), periodo, i)
    grupos = []
    activo = None
    for i, p in enumerate(libro.pages, 1):
        texto = p.extract_text() or ''
        t = normal(texto)
        if m := codigo.search(t):
            activo = None
            if encabezado.search(t) and m[1].zfill(2) in claves and not re.search(r'complementari|pnb liberado', t[:600]):
                activo = []
                grupos.append((m[1].zfill(2), activo))
        if activo is not None and texto.strip():
            activo.append((i, texto))
    salida = []
    for modelo, paginas in grupos:
        if not any(re.search(r'(?m)^45[ .)]', t) for _, t in paginas):
            continue
        clave, periodo, pclave = claves[modelo]
        filas = leer_preguntas(paginas, 'madrid')
        salida.append(ficha('madrid', 'Madrid', periodo, modelo,
                             [urls[0] + '#page=' + str(paginas[0][0]), urls[1] + '#page=' + str(pclave)], filas, clave))
    exigir(salida, 'No hay modelos completos de PER emparejados')
    return salida


def rojo(obj):
    color = obj.get('non_stroking_color')
    return isinstance(color, (list, tuple)) and len(color) == 3 and color[0] > .8 and max(color[1:]) < .25


def catalana(solucion):
    p = solucion.pages[0]
    palabras = p.extract_words()
    marcas = [r for r in p.rects if r['fill'] and rojo(r)]
    clave = {}
    for r in marcas:
        fila = [w for w in palabras if r['top'] <= (w['top'] + w['bottom']) / 2 <= r['bottom']]
        letra = [w['text'].lower() for w in fila if r['x0'] <= (w['x0'] + w['x1']) / 2 <= r['x1']]
        nums = [w for w in fila if w['text'].isdigit() and w['x1'] <= r['x0']]
        exigir(len(letra) == 1 and letra[0] in list('abcd') and nums, 'Casilla roja ilegible')
        n = int(max(nums, key=lambda w: w['x1'])['text'])
        exigir(n not in clave, 'Dos respuestas marcadas en una pregunta')
        clave[n] = 'abcd'.index(letra[0])
    exigir(set(clave) == TODAS, 'La plantilla debe marcar las 45 casillas')
    return clave


def valenciana(libro, filas):
    # La letra está en negro, y el texto de la alternativa correcta en rojo.
    resultado = {}
    for n, p in enumerate(libro.pages, 1):
        t = (p.filter(lambda obj: rojo(obj)).extract_text() or '').splitlines()
        for q in (q for q in filas if q['pagina'] == n):
            matches = [i for i, o in enumerate(q['opciones']) if o.strip() in ' '.join(t)]
            # Una opción corta puede estar contenida en otra oración. Exige línea completa.
            matches = [i for i in matches if any(' '.join(t[a:b+1]) == q['opciones'][i].strip()
                       for a in range(len(t)) for b in range(a, len(t)))]
            exigir(len(matches) == 1, f'Marca de respuesta ambigua en la pregunta {q["numero"]}')
            resultado[q['numero']] = matches[0]
    return resultado


def regional(region, libro, solucion, urls, etiqueta, provisional):
    paginas = [(i, p.extract_text() or '') for i, p in enumerate(libro.pages, 1)]
    texto = normal(' '.join(t for _, t in paginas))
    exigir(not re.search(r'(?:prohibid[ao]|prohibe).{0,55}reproducci', texto), 'El cuadernillo restringe la reproducción')
    if region == 'cataluna':
        codigo = r'(?i)clau\s*/\s*clave\s*:\s*([A-Z]\d{4}PEE(?:[-_]\d+)?)'
        m = re.search(codigo, paginas[0][1])
        sk = solucion.pages[0].extract_text() or ''
        s = re.search(codigo, sk)
        exigir(m and s and m[1] == s[1] and convocatoria(paginas[0][1]) == convocatoria(sk),
               'Turno o fecha del cuadernillo y la plantilla diferentes')
        modelo, periodo, organismo = m[1], convocatoria(sk), 'Cataluña'
        clave = catalana(solucion)
    elif region == 'valencia':
        modelo = re.search(r'tipo\s*[“"«]?([ab])\b', texto[:500])
        exigir(modelo and 'embarcaciones de recreo' in texto[:500], 'Falta el tipo de PER en la portada')
        sede = re.search(r'(alicante|valencia|castellon)', texto[:150])
        exigir(sede, 'Falta la sede valenciana')
        modelo, periodo, organismo = sede[1] + '-' + modelo[1].upper(), convocatoria(texto[:160]), 'Comunitat Valenciana'
    else:
        modelo, periodo, organismo = etiqueta, convocatoria(paginas[0][1]), 'Andalucía'
        clave = clave_texto(solucion.pages[0].extract_text() or '')
    filas = leer_preguntas(paginas, region)
    if region == 'valencia':
        clave = valenciana(libro, filas)
    return [ficha(region, organismo, periodo, modelo, urls, filas, clave, provisional)]
