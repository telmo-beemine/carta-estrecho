const M=window.Estabilidad,$=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const f=(v,n=2)=>new Intl.NumberFormat('es-ES',{minimumFractionDigits:n,maximumFractionDigits:n}).format(Math.abs(v)<.00001?0:v);
const signed=(v,n=2)=>(v>0?'+':'')+f(v,n);
const LESSONS=[
  {label:'Flotación',title:'Flotar es equilibrar dos fuerzas.',time:77,preset:'afloat',text:'El peso actúa hacia abajo desde G. El agua ejerce un empuje hacia arriba desde C. Al flotar en reposo, ambas fuerzas tienen la misma magnitud: el barco desplaza una masa de agua igual a su propia masa.',try:'Cambia de agua salada a dulce. Con el mismo peso, el casco necesita sumergir más volumen en agua dulce. Después aumenta la carga y mira el calado.'},
  {label:'G y C',title:'Dos centros. Dos maneras de moverse.',time:240,preset:'normal',text:'G representa la distribución de todas las masas. C es el centro geométrico de la carena: el volumen sumergido. Si solo inclinas el barco, G conserva su posición respecto al casco y C se desplaza porque cambia la forma bajo el agua.',try:'Mueve solo la escora. Después sube y baja la carga sin cambiar su peso. Distingue el cambio de C por la forma sumergida del cambio de G por la distribución de masas.'},
  {label:'Francobordo',title:'La parte que aún puede sumergirse.',time:706,preset:'afloat',text:'El francobordo mide la altura de la cubierta sobre la flotación. La reserva de flotabilidad es un volumen estanco por encima del agua. Añadir peso aumenta el calado y reduce la reserva; un volumen abierto al mar no cuenta como reserva estanca.',try:'Aumenta la carga o el lastre. Observa cómo baja el francobordo adrizado y queda menos casco por encima del agua. La cifra de reserva de este modelo excluye la cabina.'},
  {label:'Escora',title:'El par de fuerzas aparece al inclinarse.',time:853,preset:'stable',text:'Cuando las verticales del peso y del empuje se separan, forman un par. GZ es la distancia horizontal entre esas verticales. Su sentido decide si el par se opone a la escora o tiende a aumentarla.',try:'Compara +8° y −8° con carga centrada. El brazo cambia de signo y el par se opone a la inclinación en ambas bandas. Mira las flechas y la línea que las separa.'},
  {label:'Metacentro',title:'La referencia está en M, no en C.',time:964,preset:'stable',text:'Para una pequeña escora, la vertical del nuevo empuje corta aproximadamente la crujía en el metacentro inicial M₀. La altura metacéntrica es GM₀ = KM₀ − KG. Un G por encima de C puede ser compatible con estabilidad: lo decisivo inicialmente es su posición respecto a M₀.',try:'Selecciona «G debajo de M» y mira el corte transversal. Verás G por encima de C, pero por debajo de M₀. Acerca G a M₀ elevando la carga.'},
  {label:'Duro y blando',title:'Más retorno no siempre significa más comodidad.',time:1251,preset:'stiff',text:'Un GM₀ grande produce un par inicial de retorno mayor para la misma escora y desplazamiento. El balance tiende a ser más rápido: un barco «duro». Con GM₀ pequeño y positivo, la respuesta es más lenta: un barco «blando». La dinámica también depende de la inercia y la amortiguación.',try:'El ejemplo prepara un barco duro. Suéltalo, y pulsa «Preparar barco blando» para comparar las dos respuestas. Ambos tienen la misma masa, el mismo casco y la misma escora.'},
  {label:'Equilibrios',title:'Por debajo, a la altura o por encima.',time:1456,preset:'stable',text:'Con la carga centrada, GM₀ positivo corresponde a equilibrio inicial estable; negativo, a inestable; y nulo, a indiferente en la aproximación inicial. Estar adrizado un instante no demuestra estabilidad: hace falta observar la respuesta a una pequeña perturbación.',try:'Compara los tres botones de equilibrio y pulsa «Soltar el barco». En el caso indiferente usamos una escora pequeña: GM₀ = 0 no garantiza neutralidad a cualquier ángulo finito.'},
  {label:'Trasladar pesos',title:'G sigue a la masa que cambias de sitio.',time:1747,preset:'shifted',text:'Trasladar una masa a bordo mueve G en la misma dirección y no cambia el desplazamiento. Subirla eleva KG; bajarla lo reduce. Moverla hacia una banda desplaza G lateralmente y puede dejar una escora de equilibrio aunque GM₀ sea positivo.',try:'El ejemplo desplaza la carga a estribor. Suelta el barco: puede equilibrarse escorado. Después centra la carga. Prueba también a añadir lastre bajo y observa que, además de G, ahora cambian la masa y el calado.'},
  {label:'Repaso',title:'Explica lo que ves, antes de calcular.',time:1879,preset:'normal',text:'Distingue la posición de G, la geometría de C y la referencia inicial M₀. Antes de concluir que un barco se adriza, comprueba dónde están las verticales de las fuerzas. Después cambia una sola condición para entender su efecto.',try:'Predice qué ocurrirá al subir la carga, cambiar de agua o trasladar un peso a una banda. Compruébalo en el modelo y responde a las preguntas del final.'}
];
let state={...M.DEFAULT},q=M.load(state),body={angle:state.heel,velocity:0},running=false,chapter=0,view=null,lastStamp=0,accumulator=0,softNext=false,simTime=0,stopMessage='Escora fijada';
const metricNames={stable:'Estable inicialmente',unstable:'Inestable inicialmente',neutral:'Indiferente inicialmente'};
$('#chapters').innerHTML=LESSONS.map((l,i)=>`<button data-chapter="${i}" ${i===0?'aria-current="step"':''}>${l.label}</button>`).join('');
function pause(message='Escora fijada'){running=false;body.velocity=0;stopMessage=message;$('#release').textContent='Soltar el barco';}
function controls(){
  for(const key of ['heel','height','lateral','cargo','ballast','density']){
    $('#'+key).value=key==='heel'?body.angle:state[key];
    const out=$('#'+key+'Value');if(out)out.textContent=key==='heel'?signed(body.angle,1)+'°':key==='lateral'?(state.lateral===0?'Centrada':f(Math.abs(state.lateral),2)+' m a '+(state.lateral>0?'estribor':'babor')):f(state[key],key==='height'?2:1)+(key==='height'?' m sobre K':' t');
  }
}
function setPreset(name){
  pause();state=M.PRESETS[name]();q=M.load(state);body={angle:state.heel,velocity:0};
  $$('[data-preset]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.preset===name));
  controls();update();
}
function lesson(index){
  chapter=index;const l=LESSONS[index];
  $$('[data-chapter]').forEach(b=>{if(+b.dataset.chapter===index)b.setAttribute('aria-current','step');else b.removeAttribute('aria-current');});
  $('#lessonPosition').textContent=`Concepto ${index+1} de ${LESSONS.length}`;
  $('#lessonTitle').textContent=l.title;$('#lessonText').textContent=l.text;$('#lessonTry').textContent=l.try;
  $('#chapterVideo').href=`https://www.youtube.com/watch?v=LlaUUEbT2PA&t=${l.time}s`;
  $('#chapterVideo').textContent=`Vídeo · ${Math.floor(l.time/60)}:${String(l.time%60).padStart(2,'0')}`;
  $('#previous').disabled=index===0;$('#next').disabled=index===LESSONS.length-1;
  const balanceLesson=l.preset==='stiff';$('#lessonDemo').textContent=balanceLesson?'Preparar barco blando':'Preparar el ejemplo';softNext=balanceLesson;
  setPreset(l.preset);
}
$('#chapters').addEventListener('click',e=>{const b=e.target.closest('[data-chapter]');if(b)lesson(+b.dataset.chapter);});
$('#previous').onclick=()=>lesson(Math.max(0,chapter-1));$('#next').onclick=()=>lesson(Math.min(LESSONS.length-1,chapter+1));
$('#lessonDemo').onclick=()=>{if(LESSONS[chapter].preset==='stiff'){setPreset(softNext?'tender':'stiff');softNext=!softNext;$('#lessonDemo').textContent=softNext?'Preparar barco blando':'Preparar barco duro';}else setPreset(LESSONS[chapter].preset);};
$$('[data-preset]').forEach(b=>b.onclick=()=>setPreset(b.dataset.preset));
$('#reset').onclick=()=>{setPreset('normal');$('#simState').textContent='Valores restablecidos';};
for(const key of ['heel','height','lateral','cargo','ballast','density'])$('#'+key).addEventListener('input',()=>{
  pause();const value=+$('#'+key).value;
  if(key==='heel')body.angle=value;else{state[key]=value;q=M.load(state);}
  $$('[data-preset]').forEach(b=>b.setAttribute('aria-pressed','false'));controls();update();
});
function section(b){
  const scale=42,cx=172,cy=197,p=p=>`${cx+p.x*scale},${cy-p.y*scale}`,path=poly=>poly.map((v,i)=>(i?'L':'M')+p(v)).join(' ')+'Z';
  const point=(pos,color,label,dx,dy)=>`<circle cx="${cx+pos.x*scale}" cy="${cy-pos.y*scale}" r="4" fill="${color}"/><text x="${cx+pos.x*scale+dx}" y="${cy-pos.y*scale+dy}" fill="${color}" font-size="13" font-weight="600">${label}</text>`;
  const top=M.rotate({x:0,y:5},b.angle*Math.PI/180);top.y-=b.shift;
  const cargo=M.rotate({x:state.lateral,y:state.height},b.angle*Math.PI/180);cargo.y-=b.shift;
  $('#section').innerHTML=`<defs><marker id="upHead" markerWidth="6" markerHeight="6" refX="3" refY="3" orient="auto"><path d="M0 0L6 3L0 6Z" fill="#067caa"/></marker><marker id="downHead" markerWidth="6" markerHeight="6" refX="3" refY="3" orient="auto"><path d="M0 0L6 3L0 6Z" fill="#d14778"/></marker></defs>
    <rect x="0" y="${cy}" width="360" height="${300-cy}" fill="#e5f2f7"/>
    <path d="${path(b.hull)}" fill="#f4f5f3" stroke="#8b9fa6" stroke-width="1.5"/><path d="${path(b.submerged)}" fill="#b3dce9"/>
    <line x1="10" y1="${cy}" x2="350" y2="${cy}" stroke="#7bb6cc"/>
    <path d="M${p(b.k)}L${p(top)}" stroke="#acb6ba" stroke-dasharray="4 4"/>
    <line x1="${cx+b.c.x*scale}" y1="${cy-b.c.y*scale}" x2="${cx+b.c.x*scale}" y2="${cy-b.g.y*scale-25}" stroke="#067caa" stroke-dasharray="3 3" opacity=".45"/>
    <path d="M${p(b.c)}v-75" stroke="#067caa" stroke-width="2" marker-end="url(#upHead)"/>
    <path d="M${p(b.g)}v75" stroke="#d14778" stroke-width="2" marker-end="url(#downHead)"/>
    <path d="M${p(b.g)}H${cx+b.c.x*scale}" stroke="#a16c06" stroke-width="2"/>
    ${state.cargo>0?`<rect x="${cx+cargo.x*scale-8}" y="${cy-cargo.y*scale-6}" width="16" height="12" rx="2" fill="#e3a444"/>`:''}
    ${point(b.c,'#067caa','C',8,8)}${point(b.g,'#d14778','G',-20,-6)}${point(b.m,'#a16c06','M₀',8,-8)}${point(b.k,'#6b7d86','K',8,15)}
    <text x="12" y="288" fill="#70838d" font-size="11">Escora ${signed(b.angle,1)}° · agua horizontal</text>`;
}
function update(){
  const b=M.atAngle(q,body.angle),type=M.classification(q.gm),far=Math.abs(body.angle)>10,off=Math.abs(q.tg)>.001;
  $('#kg').textContent=f(q.kg)+' m';$('#km').textContent=f(q.km)+' m';$('#gm').textContent=signed(q.gm)+' m';$('#gz').textContent=signed(b.gz,3)+' m';
  $('.gm-metric').className='gm-metric '+type;$('#equilibrium').textContent=metricNames[type];
  $('#mass').textContent=f(q.mass,1)+' t';$('#draft').textContent=f(q.draft)+' m';$('#freeboard').textContent=f(q.freeboard)+' m';$('#reserve').textContent=f(q.reserve,1)+' m³';$('#moment').textContent=signed(b.moment,1)+' kN·m';$('#coefficient').textContent=f(q.coefficient);
  let observation;
  if(b.deckWet)observation='El borde de cubierta toca el agua. Hemos alcanzado un límite del modelo estanco; no se simula inundación ni vuelco.';
  else if(off)observation='La carga está descentrada. G se desplaza hacia esa banda: el barco puede alcanzar su equilibrio con escora aunque GM₀ sea positivo.';
  else if(type==='neutral')observation='G y M₀ coinciden: el par inicial es nulo. El pequeño GZ residual procede de la forma del casco a este ángulo, fuera de la idealización lineal.';
  else if(type==='unstable')observation='G está por encima de M₀. Una pequeña inclinación genera un par que la aumenta; estar adrizado no es un equilibrio estable.';
  else observation='G está por debajo de M₀. Para pequeñas escoras, el par se opone a la inclinación. Baja la carga para aumentar esa respuesta inicial.';
  if($('#observation').textContent!==observation)$('#observation').textContent=observation;
  $('#initialNote').textContent=far?'Escora mayor de 10°: no extrapoles GM₀ · sen φ. El GZ mostrado se calcula con la geometría sumergida; M₀ sigue siendo la referencia inicial.':'M₀ y GM₀ describen la estabilidad inicial. El brazo GZ se obtiene de la geometría sumergida del modelo.';
  $('#motionHint').textContent=Math.abs(body.angle)<.1&&!off?'Al soltar desde 0° aplicamos una pequeña perturbación de 2° para observar la respuesta.':type==='stable'&&!off?`Periodo orientativo del modelo: ${f(q.period,1)} s. Cambiar GM₀ cambia el ritmo de balance.`:off?'Al soltar, la posición de equilibrio puede quedar escorada.':'Observa la respuesta a una perturbación pequeña. La animación se limita a 30° y a cubierta seca.';
  $('#simState').textContent=running?'Balance en movimiento':b.deckWet?'Cubierta al agua':stopMessage;
  $('#limit').hidden=!b.deckWet&&Math.abs(body.angle)<30;
  $('#limit').textContent=b.deckWet?'Simulación detenida: el borde de cubierta ha tocado el agua. Reduce la escora o cambia la distribución de pesos.':'Simulación detenida al alcanzar 30°. La estabilidad a grandes ángulos requiere un análisis completo.';
  section(b);view?.update(q,b);
}
$('#release').onclick=()=>{
  if(running){pause();update();return;}
  const b=M.atAngle(q,body.angle);if(b.deckWet||Math.abs(body.angle)>=30){update();return;}
  if(Math.abs(body.angle)<.1&&Math.abs(q.tg)<.001){body.angle=2;controls();}
  running=true;body.velocity=0;accumulator=0;simTime=0;$('#release').textContent='Pausar el balance';update();
};
document.addEventListener('visibilitychange',()=>{if(document.hidden){pause();update();}});
$$('[data-view]').forEach(button=>button.onclick=()=>{view?.setView(button.dataset.view);$$('[data-view]').forEach(b=>b.setAttribute('aria-pressed',b===button));});
$('#transparent').onchange=()=>view?.setTransparent($('#transparent').checked);
let lastUI=0;
function loop(stamp){
  const dt=Math.min(.05,(stamp-lastStamp)/1000||0);lastStamp=stamp;
  if(running){
    accumulator+=dt;
    while(accumulator>=1/120){const next=M.step(q,body,1/120);body=next;accumulator-=1/120;simTime+=1/120;if(next.stopped){pause('Límite del modelo');controls();update();break;}}
    const b=M.atAngle(q,body.angle);view?.update(q,b);
    if(running&&simTime>1&&Math.abs(body.velocity)<.0005&&Math.abs(b.gz)<.0003){pause('Equilibrio alcanzado');controls();update();}
    if(running&&simTime>30){pause('Balance pausado tras 30 s');controls();update();}
    if(stamp-lastUI>80){lastUI=stamp;controls();update();}
  }else view?.draw();
  requestAnimationFrame(loop);
}
const QUESTIONS=[
  {q:'Subes una carga que ya estaba a bordo, sin moverla hacia ninguna banda. ¿Qué ocurre?',options:['Aumenta KG y la masa total permanece igual.','C disminuye siempre la misma distancia que sube G.','Aumenta el desplazamiento porque la carga está más alta.'],key:0,why:'Trasladar no es embarcar: la masa total no cambia. El momento vertical de esa masa sí aumenta, así que sube G y se reduce GM₀ para la misma condición de flotación.'},
  {q:'Un barco tiene G por encima de C. ¿Puedes afirmar que es inestable?',options:['Sí: G siempre debe quedar por debajo de C.','No: para la estabilidad inicial importa la posición de G respecto a M₀.','Sí, salvo que navegue en agua dulce.'],key:1,why:'G y C cumplen funciones distintas. Muchos barcos tienen G por encima de C y conservan un GM₀ positivo porque M₀ queda aún más alto.'},
  {q:'Pasas de agua salada a dulce manteniendo la misma carga. ¿Qué observas?',options:['El barco pesa menos y disminuye su calado.','Se necesita menos volumen sumergido.','Se necesita más volumen sumergido para compensar la menor densidad.'],key:2,why:'El equilibrio exige igual masa de agua desplazada. Como la densidad del agua dulce es menor, el volumen desplazado aumenta y, en este casco, también el calado.'},
  {q:'Trasladas una masa a estribor sin cambiar su altura. ¿Qué sigue siendo posible con GM₀ positivo?',options:['Una posición de equilibrio escorada por el desplazamiento lateral de G.','Que el desplazamiento del barco aumente por el traslado.','Que G permanezca en crujía independientemente del peso movido.'],key:0,why:'GM₀ positivo describe la respuesta inicial para la distribución vertical. Un G lateral añade un momento escorante: el equilibrio puede encontrarse a un ángulo distinto de cero.'},
  {q:'Si GM₀ es exactamente cero, ¿cuál es la interpretación más precisa?',options:['El casco no puede flotar.','La respuesta lineal inicial es nula; a ángulos finitos hay que considerar la geometría.','El barco permanece estable a cualquier escora, incluso con agua en cubierta.'],key:1,why:'El equilibrio indiferente es una idealización de la estabilidad inicial. GM₀ = 0 no permite asegurar el comportamiento a grandes ángulos ni ignorar el agua que pueda entrar.'}
];
let question=0,answered=null,score=0;
function quiz(){
  if(question===QUESTIONS.length){$('#quiz').innerHTML=`<small>Repaso terminado</small><h3>${score} de ${QUESTIONS.length} respuestas correctas.</h3><p>Vuelve al modelo para experimentar con lo que te haya resultado menos intuitivo.</p><button class="primary" id="quizRestart">Repetir el repaso</button>`;return;}
  const q=QUESTIONS[question];
  $('#quiz').innerHTML=`<small>Pregunta ${question+1} de ${QUESTIONS.length} · Elaboración propia</small><h3>${q.q}</h3><div class="quiz-options">${q.options.map((s,i)=>`<button data-answer="${i}" ${answered!==null?'disabled':''} class="${answered!==null&&(i===q.key)?'correct':answered===i?'wrong':''}">${s}</button>`).join('')}</div>${answered===null?'':`<div class="feedback" role="status"><b>${answered===q.key?'Correcto.':'Revisa esta idea.'}</b> ${q.why}<button class="primary" id="quizNext">${question===QUESTIONS.length-1?'Ver resultado':'Siguiente pregunta'}</button></div>`}`;
}
$('#quiz').addEventListener('click',e=>{
  const a=e.target.closest('[data-answer]');
  if(a&&answered===null){answered=+a.dataset.answer;if(answered===QUESTIONS[question].key)score++;quiz();$('#quizNext').focus({preventScroll:true});}
  if(e.target.id==='quizNext'){question++;answered=null;quiz();}
  if(e.target.id==='quizRestart'){question=0;answered=null;score=0;quiz();}
});
lesson(0);quiz();
try{const {createScene}=await import('./escena.js');view=createScene($('#scene'),$('#sceneLabels'));update();}
catch(error){$('#no3d').hidden=false;$('#sceneLabels').hidden=true;$('#scene').hidden=true;$$('[data-view]').forEach(b=>b.disabled=true);$('#transparent').disabled=true;console.warn('Vista 3D no disponible:',error.message);}
requestAnimationFrame(loop);
