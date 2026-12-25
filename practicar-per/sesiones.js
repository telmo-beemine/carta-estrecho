// Un acierto posterior al último error retira la pregunta del repaso.
// Los simulacros conservan siempre sus respuestas originales.
export function bancoDePractica(examenes, intentos, registro) {
  return examenes.flatMap(examen => {
    const intento = intentos[examen.id];
    const entrega = intento?.terminado ? (intento.entrega ?? intento.fin - examen.duracion_minutos * 60000) : 0;
    return examen.preguntas.filter(q => !q.anulada).map(q => {
      const dato = registro[q.id];
      const enExamen = intento?.terminado && intento.respuestas?.[q.id] !== q.respuesta_correcta;
      const reciente = dato?.fecha >= entrega;
      const pendiente = reciente ? !dato.acierto : !!enExamen;
      return { q, examen, pendiente, enExamen, fecha: dato?.fecha || 0 };
    });
  });
}

export function elegirSesion(banco, { tema, zona, modelo, repaso }, azar = Math.random) {
  const candidatos = banco.filter(item =>
    (!zona || item.examen.lugar === zona) &&
    (!tema || item.q.bloque === tema) &&
    (!modelo || (item.examen.id === modelo && item.enExamen)) &&
    (!repaso || item.pendiente));
  for (let i = candidatos.length - 1; i > 0; i--) {
    const j = Math.floor(azar() * (i + 1));
    [candidatos[i], candidatos[j]] = [candidatos[j], candidatos[i]];
  }
  // Avanza antes de repetir. La fecha solo corresponde a la práctica libre.
  return candidatos.sort((a,b) => a.fecha - b.fecha).slice(0,5);
}
