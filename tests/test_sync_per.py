import copy
import json
import os
import sys
import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / 'scripts'))
import sync_examenes_per as sync
from per_pdf import clave_texto, huella, leer_preguntas

EXAMEN = json.loads((ROOT / 'data/examenes-per.json').read_text())['examenes'][0]


class Importacion(unittest.TestCase):
    def test_enunciados_y_plantilla_fieles(self):
        textos = []
        for q in EXAMEN['preguntas']:
            textos.append(str(q['numero']) + ' ' + q['enunciado'])
            textos.extend(f'{letra}) {opcion}' for letra, opcion in zip('abcd', q['opciones']))
        preguntas = leer_preguntas([(1, '\n'.join(textos))], 'madrid')
        self.assertEqual(huella(preguntas), huella(EXAMEN['preguntas']))
        with self.assertRaises(ValueError):
            leer_preguntas([(1, '\n'.join(textos[:-1]))], 'madrid')
        claves = '\n'.join(f'{i} A' for i in range(1, 46))
        self.assertEqual(len(clave_texto(claves)), 45)
        for mala in [claves + '\n45 B', claves.replace('15 A', '15 ANULADA')]:
            with self.assertRaises(ValueError):
                clave_texto(mala)

    def test_no_mezcla_meses_turnos_ni_titulaciones(self):
        raiz = 'https://agricultura.gencat.cat/'
        docs = {raiz + f'{tipo}-B0726{modelo}.pdf' for tipo in ['questionari', 'solucions']
                for modelo in ['PEE-1', 'PEE-2']}
        parejas = list(sync.emparejar('cataluna', docs))
        self.assertEqual(len(parejas), 2)
        for turno, libro, clave in parejas:
            self.assertIn(turno, libro.lower())
            self.assertIn(turno, clave.lower())
        self.assertIsNone(sync.clasificar('cataluna', raiz + 'solucions-B0726PI.pdf'))
        self.assertIsNone(sync.clasificar('valencia', 'https://gva.es/plantilla+PER+Complement.+abril.pdf/uuid'))
        self.assertFalse(sync.permitido('https://gva.es.example.com/x', 'gva.es'))
        self.assertFalse(sync.permitido('http://gva.es/x', 'gva.es'))

    @patch.dict(os.environ, {'OPENAI_API_KEY': ''})
    def test_reintentos_permutaciones_y_plantillas_rectificadas(self):
        banco = [copy.deepcopy(EXAMEN)]
        otra = copy.deepcopy(EXAMEN)
        otra['id'] += '-otro'
        otra['preguntas'].reverse()
        self.assertEqual(sync.incorporar(banco, [otra]), 0)
        cambio = copy.deepcopy(EXAMEN)
        cambio['preguntas'][0]['respuesta_correcta'] = 3
        self.assertEqual(sync.incorporar(banco, [cambio]), 1)
        self.assertEqual(banco[0]['preguntas'][0]['respuesta_correcta'], 3)
        self.assertIn('opción D', banco[0]['preguntas'][0]['explicacion'])
        self.assertEqual(sync.incorporar(banco, [cambio]), 0)
        self.assertEqual(len(banco), 1)

    def test_un_fallo_general_conserva_el_banco(self):
        with tempfile.TemporaryDirectory() as d:
            banco = Path(d) / 'banco.json'
            original = json.dumps({'examenes': [EXAMEN]}).encode()
            banco.write_bytes(original)
            with patch.object(sync, 'catalogo', return_value=(0, set())), self.assertRaises(ValueError):
                sync.sincronizar(banco, ['cataluna'], Path(d) / 'cache')
            self.assertEqual(banco.read_bytes(), original)
