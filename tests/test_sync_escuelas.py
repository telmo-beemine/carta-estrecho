import json
import sys
import unittest
from datetime import datetime, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT/'scripts'))
from sync_escuelas import DatosInvalidos, enlace, procesa, tipo_curso  # noqa: E402

AHORA = datetime(2026, 12, 27, 19, 0, tzinfo=timezone.utc)


def curso(**k):
    c = {'id': 'x.es::per::mixto::a', 'fecha_escaneo': '2026-12-28T04:00:00+01:00', 'escuela': 'Escuela X (X Náutica S.L.)', 'dominio': 'x.es', 'titulacion': 'PER', 'titulo': 'Curso PER',
         'ubicacion': {'ccaa': 'Comunidad Valenciana', 'provincia': 'Valencia', 'puerto': 'Marina'}, 'modalidad': 'Mixto', 'precio': {'importe': 500, 'confianza': 'Exacto Web'},
         'incluye': 'Teoría + 16h motor + 12h radio', 'duracion': '28 horas', 'url_curso': 'https://x.es/per', 'contacto': {'telefono': '600 000 000', 'email': 'a@x.es'},
         'media': {'imagen_url': 'https://x.es/foto.jpg'}}
    return {**c, **k}


def api(*cursos, **k):
    return {'ok': True, 'total_filtrados': len(cursos), 'cursos': list(cursos), **k}


class Sincronizacion(unittest.TestCase):
    def test_normaliza(self):
        datos, _ = procesa(api(curso()), ahora=AHORA)
        c, = datos['cursos']
        self.assertEqual((c['escuela'], c['comunidad'], c['pagina'], c['paquete'], c['precio']), ('Escuela X', 'Comunitat Valenciana', 'per', 'completo', 500))
        self.assertEqual(datos['revisado'], '2026-12-27', 'una fecha futura se limita a hoy')
        self.assertNotIn('foto.jpg', json.dumps(datos), 'no se usan fotos de las escuelas')

    def test_ids_repetidos(self):
        datos, _ = procesa(api(curso(titulo='Entre semana'), curso(titulo='Fin de semana'), curso(titulo='Fin de semana')), ahora=AHORA)
        self.assertEqual(len(datos['cursos']), 2)

    def test_sede_del_titulo(self):
        u = {'ccaa': 'Comunidad de Madrid', 'provincia': 'Madrid', 'puerto': 'Embalse de San Juan (Madrid) / Marina Mar (Valencia)'}
        datos, _ = procesa(api(curso(titulo='PER (Valencia)', ubicacion=u)), ahora=AHORA)
        self.assertEqual((datos['cursos'][0]['provincia'], datos['cursos'][0]['localidad']), ('Valencia', 'Marina Mar'))

    def test_respuestas_que_no_se_publican(self):
        antes = {'cambiado': '2026-12-01', 'cursos': [{}] * 10}
        for datos in ({'ok': False}, api(), api(curso(), total_filtrados=9), {'ok': True, 'cursos': 'no'}):
            with self.assertRaises(DatosInvalidos):
                procesa(datos, ahora=AHORA)
        with self.assertRaises(DatosInvalidos):
            procesa(api(curso()), antes, AHORA)

    def test_contenido_hostil(self):
        c = curso(titulo='<img src=x onerror=alert(1)>PER', incluye='<script>alert(1)</script>Teoría', url_curso='javascript:alert(1)', precio={'importe': -5})
        d = procesa(api(c), ahora=AHORA)[0]['cursos'][0]
        self.assertNotIn('<', json.dumps(d))
        self.assertEqual(d['url'], 'https://x.es/')
        self.assertNotIn('precio', d)
        self.assertEqual(enlace('https://x.es/es/step/checkout/1', 'x.es'), 'https://x.es/')
        self.assertEqual(enlace('[https://x.es/a](https://x.es/a)', 'x.es'), 'https://x.es/a')

    def test_tipo_de_curso(self):
        for esperado, tit, mod, titulo, incluye in [
            ('teoria', 'PER', 'Online', 'PER online', '30h aula virtual; prácticas y tasas aparte'),
            ('extras', 'PER', 'Presencial', 'PER + Vela', 'Teoría + 16h motor + 12h radio + 16h vela'),
            ('completo', 'Patrón de Yate', 'Online', 'PY', 'Teoría a distancia + 48h prácticas de motor'),
            ('otro', 'Capitán de Yate', 'Mixto', 'CY', 'Teoría y/o prácticas de travesía 48h'),
            ('practicas', 'PNB', 'Solo Prácticas', 'Pack', '8h motor + 4h radio'),
            ('privado', 'Licencia de Navegación', 'Presencial', 'Licencia privada', '6 horas'),
            ('completo', 'PER', 'Mixto', 'PER Completo', 'Teoría online, 12h curso radio y 16h prácticas de motor. Tasas aparte (60€ examen).'),
            ('completo', 'Patrón de Yate', 'Presencial', 'PY + Prácticas', 'Teoría presencial + prácticas de navegación (48h). Tasas no incluidas.'),
            ('completo', 'PNB', 'Presencial', 'PNB', '15h teoría + 8h prácticas + 4h radio (prácticas vela opcionales aparte)'),
            ('teoria', 'Capitán de Yate', 'Mixto', 'CY', 'Preparación teórica. Prácticas y tasas no incluidas.'),
            ('teoria', 'PER', 'Online', 'PER', 'Curso teórico. Prácticas reglamentarias y tasas oficiales no incluidas.'),
            ('teoria', 'PER', 'Presencial', 'PER', 'Clases presenciales; tasas y prácticas aparte'),
            ('otro', 'PNB', 'Mixto', 'PNB + Prácticas', 'Teoría (16h) y opciones de packs con prácticas motor (8h) y radio (4h)'),
            ('otro', 'Capitán de Yate', 'Mixto', 'CY', 'Teoría con opción a prácticas oficiales de 48h'),
            ('otro', 'PER', 'Presencial', 'PER Teórico + Motor + Radio', 'Teoría, motor y radio; tasas aparte')]:
            self.assertEqual(tipo_curso(tit, mod, titulo, incluye), esperado, titulo)


class PaginasDeCursos(unittest.TestCase):
    def test_paginas_al_dia(self):
        """El HTML publicado coincide con los datos: si falla, ejecuta scripts/generar_cursos.py."""
        import generar_cursos as g
        for p in g.PAGINAS:
            self.assertEqual((ROOT/'cursos'/p['slug']/'index.html').read_text(), g.pagina(p), p['slug'])
        self.assertEqual((ROOT/'cursos/index.html').read_text(), g.portada())

    def test_descripcion_con_muchas_escuelas(self):
        import generar_cursos as g
        base = [c for c in g.CURSOS if c['pagina'] == 'per' and c.get('precio') and c.get('paquete') == 'completo'][0]
        padre = [p for p in g.PAGINAS if p['slug'] == 'per'][0]
        for nombre, veces in (('Escuela Náutica de Navegación Número', 40), ('A', 2), ('E' * 89, 3)):
            p = g.local(padre, 'Illes Balears', [{**base, 'escuela': f'{nombre} {i}'} for i in range(veces)])
            self.assertTrue(p['desc'].endswith('en Cursos de Barco.'), p['desc'])
            self.assertLess(len(p['desc']), 280)

    def test_fotos_sin_repetir(self):
        import generar_cursos as g
        for c in g.CURSOS:
            for f in g.banco(c):
                self.assertTrue((ROOT/f'img/cursos/{f}.jpg').is_file() and (ROOT/f'img/cursos/{f}-s.jpg').is_file(), f)
                self.assertIn(f, g.DATOS['fotos'], 'falta el autor de la foto')
        for p in g.PAGINAS:
            vistas = [c['foto'] for c in g.variadas(p['cursos'])]
            menor = min(len(g.banco(c)) for c in p['cursos'])
            self.assertEqual(len(set(vistas[:menor])), min(menor, len(vistas)), p['slug'])

    def test_paginas_locales_con_varias_escuelas(self):
        import generar_cursos as g
        for p in g.PAGINAS:
            if p.get('padre'):
                self.assertGreaterEqual(len(p['cursos']), 3)
                self.assertGreaterEqual(len({c['escuela'] for c in p['cursos'] if c.get('precio')}), 2)


if __name__ == '__main__':
    unittest.main()
