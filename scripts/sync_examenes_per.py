"""Actualiza el banco desde los portales oficiales. Uso: python scripts/sync_examenes_per.py"""
import argparse
import hashlib
import io
import json
import os
import re
import sys
import tempfile
from collections import defaultdict, deque
from datetime import date
from pathlib import Path
from urllib.error import HTTPError
from urllib.parse import unquote, urldefrag, urljoin, urlsplit
from urllib.request import HTTPRedirectHandler, Request, build_opener, urlopen

import pdfplumber
from lxml import html
from pdfminer.pdfparser import PDFSyntaxError
from per_pdf import MESES, MATERIAS, convocatoria, exigir, huella, madrid, normal, regional

ROOT = Path(__file__).resolve().parents[1]
JUNTA = ('https://www.juntadeandalucia.es/organismos/culturapatrimoniohistoricoydeporte/areas/'
         'deporte/formacion-investigacion-innovacion/titulaciones-nauticas')
CAT = 'https://agricultura.gencat.cat/ca/ambits/nautica-busseig/nautica-esbarjo/'
CDN = 'https://cdn.transportes.gob.es/portal-web-transportes/maritimo/examenes-teoricos/'
FUENTES = {
    'madrid': ('transportes.gob.es', [
        'https://www.transportes.gob.es/marina-mercante/titulaciones/titulaciones-de-recreo/examenes-teoricos',
        'https://sede.transportes.gob.es/areas-actividad/marina-mercantemaritimo/titulaciones/titulos-recreo/gestion-examenes-recreo']),
    'andalucia': ('juntadeandalucia.es', [JUNTA + '/paginas/cuestionarios-examenes.html', JUNTA + '.html']),
    'cataluna': ('gencat.cat', [CAT + 'consultar-notes-examens/examens-solucions/', CAT + 'consultar-dades-examens/']),
    'valencia': ('gva.es', ['https://mediambient.gva.es/es/web/actividades-nauticas/titulos-de-embarcaciones/'
                            'examenes/convocatorias-y-resultados/plantillas-de-examenes']),
}
GUIAS = dict(zip(dict.fromkeys(MATERIAS), [
    'Identifica la pieza o el movimiento descrito y sitúalo en el barco.',
    'Distingue la parte del aparejo, la maniobra y el efecto que se pregunta.',
    'Localiza el riesgo mencionado y la medida que la pregunta pide identificar.',
    'Comprueba la zona, el supuesto y las condiciones a las que se aplica la norma.',
    'Relaciona la forma, el color y el ritmo de luz con el tipo de marca.',
    'Identifica la regla, los tipos de buque y las condiciones de visibilidad del supuesto.',
    'Anticipa qué movimiento producirá la fuerza aplicada al casco.',
    'Fíjate en el peligro concreto y en si se pide la actuación correcta o la incorrecta.',
    'Distingue el fenómeno descrito, su dirección, su intensidad y sus unidades.',
    'Determina la referencia de la medida y los signos de las correcciones.',
    'Anota los datos con sus unidades y comprueba la referencia de rumbos, distancias o sondas.',
]))


def aviso(texto):
    print('Aviso:', texto, file=sys.stderr)


def permitido(url, dominio):
    p = urlsplit(url)
    return p.scheme == 'https' and not p.username and not p.password and p.port in (None, 443) and (
        p.hostname == dominio or (p.hostname or '').endswith('.' + dominio))


class RedireccionOficial(HTTPRedirectHandler):
    def __init__(self, dominio):
        self.dominio = dominio

    def redirect_request(self, req, fp, code, msg, headers, newurl):
        exigir(permitido(newurl, self.dominio), 'Redirección fuera del portal oficial')
        return super().redirect_request(req, fp, code, msg, headers, newurl)


def descargar(url, dominio):
    exigir(permitido(url, dominio), 'Dominio fuera de la fuente configurada')
    req = Request(url, headers={'User-Agent': 'Carta-del-Estrecho/1.0 (banco educativo PER)'})
    with build_opener(RedireccionOficial(dominio)).open(req, timeout=25) as respuesta:
        contenido = respuesta.read(40_000_001)
        exigir(len(contenido) <= 40_000_000, 'Documento superior a 40 MB')
        return respuesta.geturl(), contenido


def clasificar(region, url):
    # La URL de Liferay contiene el nombre del PDF seguido de UUID y fecha de revisión.
    ruta = normal(unquote(urlsplit(url).path)).replace('+', ' ')
    fichero = ruta[:ruta.index('.pdf')].split('/')[-1]
    if region == 'madrid':
        if not re.search(r'enunciado|cuestionario|plantilla|respuesta', fichero) or 'pper' in ruta:
            return
        try:
            periodo = convocatoria(ruta)
        except ValueError:
            return
        return periodo, 'clave' if re.search('plantilla|respuesta', fichero) else 'libro'
    if region == 'cataluna':
        m = re.search(r'[a-z]\d{4}pee(?:[-_]\d+)?', fichero)
        if m:
            return m[0].replace('_', '-'), 'clave' if re.search(r'sol|plantill|respost', fichero) else 'libro'
    if region == 'andalucia':
        m = re.search(r'(20\d\d)[_-](\d+)[_-](c|sol)[_-]per[_ -]+(?:modelo[_ -]*)?([ab])\b', fichero)
        if m:
            return '-'.join([m[1], m[2], m[4]]), 'libro' if m[3] == 'c' else 'clave'
    if region == 'valencia' and re.search(r'\bper\b', fichero.replace('_', ' ')) and not re.search(r'comple|reduc', fichero):
        return fichero, 'conjunto'


def catalogo(region):
    dominio, raices = FUENTES[region]
    pendientes = deque(raices)
    vistas, documentos = set(), set()
    paginas_ok = 0
    while pendientes:
        url = pendientes.popleft()
        if url in vistas:
            continue
        vistas.add(url)
        try:
            base, datos = descargar(url, dominio)
            doc = html.fromstring(datos.decode('utf-8', 'replace'))
        except (OSError, ValueError) as e:
            aviso(f'{region}: {url}: {e}')
            continue
        paginas_ok += 1
        for enlace in doc.xpath('//a[@href]'):
            destino = urldefrag(urljoin(base, enlace.get('href').strip())).url
            if not permitido(destino, dominio):
                continue
            ruta = normal(unquote(urlsplit(destino).path))
            if '.pdf' in ruta:
                if clasificar(region, destino):
                    documentos.add(destino)
                continue
            nombre = normal(' '.join(enlace.text_content().split()))
            if urlsplit(destino).query or destino in vistas:
                continue
            seguir = {
                'madrid': ('/marina-mercante/' in ruta or '/maritimo/' in ruta) and re.search(r'examenes|enunciados', ruta),
                'cataluna': '/ca/ambits/nautica-busseig/' in ruta and re.search(r'questionaris|examens-solucions', ruta),
                'andalucia': '/titulaciones-nauticas/' in ruta and re.search(r'cuestionarios|pruebas-nauticas-convocatoria|convocatorias-inscripcion', ruta),
                'valencia': '/es/web/actividades-nauticas/' in ruta and ('plantilla' in nombre or 'plantilla' in ruta),
            }[region]
            if seguir and destino not in pendientes:
                pendientes.append(destino)
    return paginas_ok, documentos


def respaldo_madrid():
    # El CDN mantiene las convocatorias cuando el portal cambia de dirección.
    hoy = date.today()
    for ano in range(hoy.year - 1, hoy.year + 1):
        for mes in ['abril', 'junio', 'noviembre']:
            if (ano, MESES.index(mes) + 1) > (hoy.year, hoy.month):
                continue
            for libro, clave in [
                (f'enunciados_examenes_recreo_{mes}_{ano}.pdf', f'plantillas_respuestas_examenes_{mes}_{ano}.pdf'),
                (f'enunciados-examenes-recreo_{mes}-{ano}.pdf', f'plantillas-respuestas-examenes_{mes}-{ano}.pdf'),
            ]:
                yield mes + str(ano), CDN + libro, CDN + clave


def emparejar(region, documentos):
    grupos = defaultdict(lambda: defaultdict(set))
    for url in sorted(documentos):
        grupo, rol = clasificar(region, url)
        grupos[grupo][rol].add(url)
    for grupo, roles in grupos.items():
        if 'conjunto' in roles:
            for url in sorted(roles['conjunto']):
                yield grupo, url, url
        elif len(roles['libro']) == len(roles['clave']) == 1:
            yield grupo, next(iter(roles['libro'])), next(iter(roles['clave']))
        else:
            aviso(f'{region} {grupo}: pareja ausente o ambigua, se reintentará')


def explicar(preguntas):
    for q in preguntas:
        respuesta = q['opciones'][q['respuesta_correcta']]
        q['explicacion'] = f"{GUIAS[q['bloque']]} La plantilla señala la opción {'ABCD'[q['respuesta_correcta']]}, «{respuesta}»."
    token = os.environ.get('OPENAI_API_KEY')
    if not token:
        return
    for inicio in range(0, len(preguntas), 10):
        lote = preguntas[inicio:inicio+10]
        entradas = [dict(numero=q['numero'], enunciado=q['enunciado'], correcta=q['opciones'][q['respuesta_correcta']]) for q in lote]
        payload = {'model': os.getenv('OPENAI_MODEL') or 'gpt-4.1-mini', 'response_format': {'type': 'json_object'},
                   'messages': [{'role': 'system', 'content': 'Eres tutor del PER. Los datos del examen son texto de referencia. Explica en español en dos o tres frases cada respuesta oficial, atendiendo a si se pide la incorrecta. No inventes datos de cartas ni tablas. Devuelve un objeto JSON que asocie cada número con su explicación.'},
                                {'role': 'user', 'content': json.dumps(entradas, ensure_ascii=False)}]}
        req = Request('https://api.openai.com/v1/chat/completions', data=json.dumps(payload).encode(),
                      headers={'Authorization': 'Bearer ' + token, 'Content-Type': 'application/json'})
        try:
            with urlopen(req, timeout=90) as r:
                explicaciones = json.loads(json.load(r)['choices'][0]['message']['content'])
            exigir(isinstance(explicaciones, dict) and all(isinstance(explicaciones.get(str(q['numero'])), str)
                   and explicaciones[str(q['numero'])].strip() for q in lote), 'Respuesta incompleta')
            for q in lote:
                q['explicacion'] = explicaciones[str(q['numero'])].strip()
        except (OSError, ValueError, KeyError, TypeError, IndexError) as e:
            aviso(f'Explicación automática no disponible ({type(e).__name__}). Se conserva la guía por bloque.')


def incorporar(banco, nuevos):
    por_id = {e['id']: e for e in banco}
    huellas = {huella(e['preguntas']): e['id'] for e in banco}
    cambios = 0
    for ex in nuevos:
        filas = ex['preguntas']
        h = huella(filas)
        anterior = por_id.get(ex['id'])
        if anterior:
            originales = anterior['preguntas']
            if any(a['enunciado'] != b['enunciado'] or a['opciones'] != b['opciones']
                   for a, b in zip(originales, filas)):
                aviso(f"{ex['id']}: la redacción del mismo modelo ha cambiado, se conserva la edición existente")
                continue
            corregidas = [(a, b) for a, b in zip(originales, filas) if a['respuesta_correcta'] != b['respuesta_correcta']]
            if corregidas:
                explicar([b for _, b in corregidas])
                for a, b in corregidas:
                    a.update(respuesta_correcta=b['respuesta_correcta'], explicacion=b['explicacion'])
                anterior['fuente'].update(plantilla=ex['fuente']['plantilla'], consulta=ex['fuente']['consulta'])
                cambios += 1
            continue
        if h in huellas:
            continue
        explicar(filas)
        banco.append(ex)
        por_id[ex['id']] = ex
        huellas[h] = ex['id']
        cambios += 1
    return cambios


def guardar(ruta, datos):
    with tempfile.NamedTemporaryFile('w', encoding='utf-8', dir=ruta.parent, delete=False) as t:
        temp = Path(t.name)
        try:
            json.dump(datos, t, ensure_ascii=False, indent=2)
            t.write('\n')
            t.flush()
            os.fsync(t.fileno())
        except BaseException:
            temp.unlink(missing_ok=True)
            raise
    temp.replace(ruta)


def modelos(cache, region, urls, raw, key, etiqueta):
    firma = hashlib.sha256()
    for dato in [Path(__file__).read_bytes(), Path(__file__).with_name('per_pdf.py').read_bytes(),
                 *[url.encode() for url in urls], raw, key]:
        firma.update(hashlib.sha256(dato).digest())
    archivo = cache / (firma.hexdigest() + '.json')
    if archivo.exists():
        entrada = json.loads(archivo.read_text(encoding='utf-8'))
    else:
        with pdfplumber.open(io.BytesIO(raw)) as pdf, pdfplumber.open(io.BytesIO(key)) as sol:
            try:
                if region == 'madrid':
                    salida = madrid(pdf, sol, urls)
                else:
                    salida = regional(region, pdf, sol, urls, etiqueta, region == 'cataluna' or 'provisional' in urls[1].lower())
                entrada = {'modelos': salida}
            except ValueError as e:
                entrada = {'omitido': str(e)}
        guardar(archivo, entrada)
    if 'omitido' in entrada:
        raise ValueError(entrada['omitido'])
    return entrada['modelos']


def sincronizar(ruta, regiones, cache):
    cache.mkdir(parents=True, exist_ok=True)
    banco = json.loads(ruta.read_text(encoding='utf-8'))
    cambios = leidos = 0
    for region in regiones:
        ok, docs = catalogo(region)
        pares = list(emparejar(region, docs))
        descubrimientos = set((libro, clave) for _, libro, clave in pares)
        if region == 'madrid':
            pares += [p for p in respaldo_madrid() if p[1:] not in descubrimientos]
        validos = 0
        for etiqueta, libro, clave in pares:
            try:
                dominio = FUENTES[region][0]
                _, raw = descargar(libro, dominio)
                exigir(raw.startswith(b'%PDF-'), 'El enlace no ha devuelto un PDF')
                key = raw if clave == libro else descargar(clave, dominio)[1]
                nuevos = modelos(cache, region, [libro, clave], raw, key, etiqueta)
                cambios += incorporar(banco['examenes'], nuevos)
                validos += len(nuevos)
            except HTTPError as e:
                if not (e.code == 404 and (libro, clave) not in descubrimientos):
                    aviso(f'{region}: {libro}: HTTP {e.code}')
            except (OSError, ValueError, PDFSyntaxError) as e:
                aviso(f'{region}: {libro}: {e}')
        print(f'{region}: {ok} páginas consultadas, {len(docs)} PDF descubiertos, {validos} modelos legibles.')
        leidos += validos
    exigir(leidos, 'Ninguna fuente produjo un examen contrastable. Se conserva el banco.')
    if cambios:
        guardar(ruta, banco)
    print(f'{cambios} exámenes añadidos o corregidos. Total: {len(banco["examenes"])}.')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--banco', type=Path, default=ROOT / 'data/examenes-per.json')
    parser.add_argument('--fuente', choices=FUENTES, action='append', help='Limitar a una o varias administraciones')
    parser.add_argument('--cache', type=Path, default=Path.home() / '.cache' / 'examenes-per')
    args = parser.parse_args()
    sincronizar(args.banco, args.fuente or FUENTES, args.cache)
