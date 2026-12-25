const {test} = require('node:test');
const assert = require('node:assert/strict');
const {examenes} = require('../data/examenes-per.json');
const sesiones = import('../practicar-per/sesiones.js');
const examen = examenes[0];
const [a,b,c] = examen.preguntas;
const entrega = {terminado:true, entrega:500, respuestas:{
  [a.id]:a.respuesta_correcta,
  [b.id]:(b.respuesta_correcta+1)%4
}};

test('una sesión no mezcla materias ni sedes si se filtra y no repite antes de agotar las preguntas',async()=>{
  const {bancoDePractica,elegirSesion} = await sesiones;
  const banco = bancoDePractica(examenes,{},{});
  for (const {lugar} of examenes) {
    for (const {bloque} of examen.preguntas) {
      const filtro = {zona:lugar,tema:bloque};
      const items = banco.filter(x => x.examen.lugar === lugar && x.q.bloque === bloque);
      const serie = elegirSesion(banco,filtro);
      assert.equal(serie.length,Math.min(items.length,5));
      assert.equal(new Set(serie).size,serie.length);
      assert(serie.every(item=>items.includes(item)));
      serie.forEach(item=>{item.fecha = 10;});
      const otra = elegirSesion(banco,filtro);
      assert.equal(otra.filter(item=>!item.fecha).length,Math.min(items.length-serie.length,5));
      serie.forEach(item=>{item.fecha = 0;});
    }
  }
});

test('solo entran errores y blancos de intentos finalizados y no cambia la puntuación original', async()=>{
  const {bancoDePractica,elegirSesion} = await sesiones;
  const intentos = {[examen.id]:entrega, [examenes[1].id]:{terminado:false,respuestas:{}}};
  const copia = structuredClone(intentos);
  const items = bancoDePractica(examenes,intentos,{[b.id]:{fecha:520,acierto:true}, [c.id]:{fecha:345,acierto:true}});
  assert.equal(items.filter(item=>item.pendiente).length,43);
  assert(!items.find(item=>item.q.id===b.id).pendiente);
  assert(items.find(item=>item.q.id===c.id).pendiente);
  assert.equal(elegirSesion(items,{repaso:true,modelo:examenes[1].id}).length,0);
  assert.deepEqual(intentos,copia);
});

test('el último resultado decide el repaso y los intentos antiguos siguen siendo válidos', async()=>{
  const {bancoDePractica} = await sesiones;
  const anterior = {...entrega,fin:500+90*60000, entrega:undefined};
  const items=bancoDePractica([examen],{[examen.id]:anterior},{[a.id]:{fecha:600,acierto:false},[b.id]:{fecha:600,acierto:true}});
  assert(items[0].pendiente);
  assert(!items[1].pendiente);
  assert(items[2].pendiente);
});
