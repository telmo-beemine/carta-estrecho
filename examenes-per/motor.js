// PER completo, anexo II del RD 875/2014. Las respuestas se indexan por id.
export const materias = [
  ['Nomenclatura náutica', 4], ['Elementos de amarre y fondeo', 2],
  ['Seguridad', 4], ['Legislación', 2], ['Balizamiento', 5, 2],
  ['RIPA', 10, 5], ['Maniobra y navegación', 2], ['Emergencias en la mar', 3],
  ['Meteorología', 4], ['Teoría de la navegación', 5], ['Carta náutica', 4, 2]
];

function esOpcion(valor) {
  return Number.isInteger(valor) && valor >= 0 && valor < 4;
}

export function corregirPER(examen, respuestas = {}) {
  const preguntas = examen.preguntas;
  if (!Array.isArray(preguntas) || preguntas.length !== 45) {
    throw new Error('El examen PER completo debe tener 45 preguntas.');
  }
  if (!respuestas || typeof respuestas !== 'object' || Array.isArray(respuestas)) {
    throw new TypeError('Las respuestas deben estar identificadas por el id de cada pregunta.');
  }
  const porBloque = Object.fromEntries(materias.map(([nombre, total, maxFallos = null]) =>
    [nombre, { total, maxFallos, aciertos: 0, errores: 0, enBlanco: 0, fallos: 0 }]));
  const ids = new Set();
  const numeros = new Set();
  let aciertos = 0, errores = 0, enBlanco = 0;
  for (const q of preguntas) {
    if (!q || typeof q.id !== 'string' || !q.id.trim() || ids.has(q.id) ||
        !Number.isInteger(q.numero) || q.numero < 1 || q.numero > 45 || numeros.has(q.numero) ||
        !Object.hasOwn(porBloque, q.bloque) || !Array.isArray(q.opciones) ||
        q.opciones.length !== 4 || !esOpcion(q.respuesta_correcta) || q.anulada) {
      throw new Error('La numeración, las materias o la plantilla del examen PER requieren revisión.');
    }
    ids.add(q.id);
    numeros.add(q.numero);
    const bloque = porBloque[q.bloque];
    const respuesta = Object.hasOwn(respuestas, q.id) ? respuestas[q.id] : null;
    if (respuesta == null) {
      bloque.enBlanco++;
      enBlanco++;
    } else if (!esOpcion(respuesta)) {
      throw new RangeError('Opción inválida en la pregunta ' + q.numero);
    } else if (respuesta === q.respuesta_correcta) {
      bloque.aciertos++;
      aciertos++;
    } else {
      bloque.errores++;
      errores++;
    }
  }
  if (Object.keys(respuestas).some(id => !ids.has(id))) {
    throw new Error('Hay respuestas que no pertenecen a este examen.');
  }
  const motivos = [];
  if (aciertos < 32) motivos.push('Se necesitan 32 aciertos y has obtenido ' + aciertos + '.');
  for (const [nombre, bloque] of Object.entries(porBloque)) {
    bloque.fallos = bloque.errores + bloque.enBlanco;
    if (bloque.aciertos + bloque.fallos !== bloque.total) {
      throw new Error('Distribución de preguntas incorrecta en ' + nombre);
    }
    if (bloque.maxFallos !== null && bloque.fallos > bloque.maxFallos) {
      motivos.push(nombre + ' admite hasta ' + bloque.maxFallos + ' fallos y tienes ' + bloque.fallos + '.');
    }
  }
  return { aprobado: motivos.length === 0, aciertos, errores, enBlanco, fallos: errores + enBlanco, porBloque, motivos };
}
