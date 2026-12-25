/* Physical drawing tools. All geometry is in scan pixels: no geographic measurements. */
(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.Papel = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';
  const KEY = 'cartaEstrechoPY.paper.v1', MAX = 500;
  const length = (a, b) => Math.hypot(b.x - a.x, b.y - a.y);
  const point = p => p && Number.isFinite(p.x) && Number.isFinite(p.y) && Math.abs(p.x) < 100000 && Math.abs(p.y) < 100000;
  const toPaper = (p, v) => ({x: (p.x - v.tx) / v.k, y: (p.y - v.ty) / v.k});
  const toScreen = (p, v) => ({x: p.x * v.k + v.tx, y: p.y * v.k + v.ty});
  function fixedTip(anchor, target, radius, fallback) {
    const d = length(anchor, target);
    return d < 1e-9 ? {...fallback} : {x: anchor.x + (target.x - anchor.x) * radius / d, y: anchor.y + (target.y - anchor.y) * radius / d};
  }
  function translateCompass(compass, dx, dy) {
    return {...compass, a: {x: compass.a.x + dx, y: compass.a.y + dy}, b: {x: compass.b.x + dx, y: compass.b.y + dy}};
  }
  const cross=(a,b)=>a.x*b.y-a.y*b.x;
  const minus=(a,b)=>({x:a.x-b.x,y:a.y-b.y});
  function trianglePoints(t) {
    const h=t.size/(t.kind==='cartabon'?Math.sqrt(3):1),flip=t.flipped?-1:1,c=Math.cos(t.angle),s=Math.sin(t.angle);
    return [{x:-t.size/3,y:flip*h/3},{x:2*t.size/3,y:flip*h/3},{x:-t.size/3,y:-flip*2*h/3}].map(p=>({x:t.c.x+p.x*c-p.y*s,y:t.c.y+p.x*s+p.y*c}));
  }
  function triangleEdge(t,index=t.edge) {
    const points=trianglePoints(t);return{a:points[index],b:points[(index+1)%3]};
  }
  function supportTriangle(t,guide,guideIndex=guide.edge) {
    const ownEdge=(t.edge+1)%3,e=triangleEdge(t,ownEdge),g=triangleEdge(guide,guideIndex);
    const side=cross(minus(e.b,e.a),minus(t.c,e.a)),guideSide=cross(minus(g.b,g.a),minus(guide.c,g.a));
    const target=Math.atan2(g.b.y-g.a.y,g.b.x-g.a.x)+(side*guideSide>0?Math.PI:0);
    const angle=t.angle+target-Math.atan2(e.b.y-e.a.y,e.b.x-e.a.x);
    const rotated={...t,angle},aligned=triangleEdge(rotated,ownEdge);
    return{...rotated,c:{x:t.c.x+(g.a.x+g.b.x-aligned.a.x-aligned.b.x)/2,y:t.c.y+(g.a.y+g.b.y-aligned.a.y-aligned.b.y)/2},support:{other:guide.kind,edge:guideIndex,ownEdge}};
  }
  function slideTriangle(t,dx,dy,guide) {
    const {a,b}=triangleEdge(guide,t.support.edge),span=length(a,b),u={x:(b.x-a.x)/span,y:(b.y-a.y)/span};
    const own=triangleEdge(t,t.support.ownEdge),position=p=>(p.x-a.x)*u.x+(p.y-a.y)*u.y;
    const low=Math.min(position(own.a),position(own.b)),high=Math.max(position(own.a),position(own.b));
    const margin=Math.min(span,high-low)*.08;
    const d=Math.max(margin-high,Math.min(span-margin-low,dx*u.x+dy*u.y));
    return{...t,c:{x:t.c.x+d*u.x,y:t.c.y+d*u.y}};
  }
  const physicalTools=['transportador','compas','escuadra','cartabon'];
  function instrumentVisibility(tool,paired=false){
    return paired&&['escuadra','cartabon'].includes(tool)?['escuadra','cartabon']:physicalTools.includes(tool)?[tool]:[];
  }
  function boundsInView(points,view){
    const ps=points.map(p=>toScreen(p,view));
    return{left:Math.min(...ps.map(p=>p.x)),right:Math.max(...ps.map(p=>p.x)),top:Math.min(...ps.map(p=>p.y)),bottom:Math.max(...ps.map(p=>p.y))};
  }
  function offsetToFit(bounds,rect){
    const fit=(min,max,low,high)=>max-min>high-low?(low+high-min-max)/2:min<low?low-min:max>high?high-max:0;
    return{x:fit(bounds.left,bounds.right,rect.left,rect.right),y:fit(bounds.top,bounds.bottom,rect.top,rect.bottom)};
  }
  function fitTriangleInView(t,view,rect){
    const b=boundsInView(trianglePoints(t),view),factor=Math.min(1,(rect.right-rect.left)/(b.right-b.left),(rect.bottom-rect.top)/(b.bottom-b.top));
    const result={...t,size:t.size*factor},shift=offsetToFit(boundsInView(trianglePoints(result),view),rect);
    result.c={x:t.c.x+shift.x/view.k,y:t.c.y+shift.y/view.k};
    if(factor<1||shift.x||shift.y)result.support=null;
    return result;
  }
  function segmentDistance(p, a, b) {
    const d = length(a, b) ** 2;
    const t = d ? Math.max(0, Math.min(1, ((p.x-a.x)*(b.x-a.x)+(p.y-a.y)*(b.y-a.y))/d)) : 0;
    return length(p, {x:a.x+t*(b.x-a.x), y:a.y+t*(b.y-a.y)});
  }
  function hitDistance(p, s) {
    if (s.type === 'point') return length(p, s.p);
    if (s.type === 'line') return segmentDistance(p, s.a, s.b);
    if (s.type === 'circle') return Math.abs(length(p, s.c) - s.r);
    return Math.min(...s.points.slice(1).map((b,i) => segmentDistance(p,s.points[i],b)));
  }
  function validShape(s) {
    if (!s || typeof s !== 'object') return false;
    if (s.type === 'point') return point(s.p);
    if (s.type === 'line') return point(s.a) && point(s.b);
    if (s.type === 'circle') return point(s.c) && Number.isFinite(s.r) && s.r > 0 && s.r < 100000;
    return s.type === 'arc' && Array.isArray(s.points) && s.points.length >= 2 && s.points.length <= 2000 && s.points.every(point);
  }
  function restore(raw) {
    try {
      const data = JSON.parse(raw);
      if (data?.version !== 1 || !Array.isArray(data.shapes) || data.shapes.length > MAX || !data.shapes.every(validShape)) return [];
      return data.shapes;
    } catch (_) { return []; }
  }
  function createHistory(initial = []) {
    let shapes = initial.slice(), history = [];
    return {
      get shapes() { return shapes; },
      get canUndo() { return history.length > 0; },
      replace(next) {
        if (next.length > MAX || !next.every(validShape)) return false;
        history.push(shapes); if (history.length > 60) history.shift();
        shapes = next; return true;
      },
      undo() { if (!history.length) return false; shapes = history.pop(); return true; }
    };
  }
  function mount({svg, rail, controls, getView, panBy, zoomAt, stopMotion}) {
    let initial = [];
    try { initial = restore(localStorage.getItem(KEY)); } catch (_) {}
    const history = createHistory(initial);
    let active = false, tool = 'mover', pending = null, cursor = null, drag = null, pinch = null, arcMode = false, pairMode=false;
    const pointers = new Map();
    let pro = null, compass = null, storageOK = true;
    const triangles={escuadra:null,cartabon:null},isTriangle=name=>name==='escuadra'||name==='cartabon';
    const edgeNames=kind=>kind==='cartabon'?['Cateto largo','Hipotenusa','Cateto corto']:['Cateto AB','Hipotenusa','Cateto CA'];
    const names = {mover:'Mover', recta:'Recta', punto:'Punto', transportador:'Transportador', compas:'Compás', escuadra:'Escuadra · 45°', cartabon:'Cartabón · 30° / 60°', borrar:'Borrar'};
    const tips = {
      mover:'Elige un útil. Al cambiar, guardamos el anterior. Arrastra el fondo para mover la carta.',
      recta:'Pulsa el origen y después el final, o arrastra para dibujar una recta. No hay imán. Esc cancela el primer punto.',
      punto:'Pulsa para marcar una situación. Lee la latitud y la longitud en los márgenes impresos de la carta.',
      transportador:'Mueve desde el centro, gira la regla azul y lee los grados en el aro.',
      compas:'Abre las puntas, fija la apertura y trasládala a la escala de latitudes.',
      escuadra:'Centro: mover. Asa azul: girar. Elige el borde por el que quieres trazar.',
      cartabon:'Centro: mover. Asa azul: girar. Elige el borde por el que quieres trazar.',
      borrar:'Pulsa cerca de un trazo de lápiz para borrarlo. Deshacer permite recuperarlo.'
    };
    const local = e => {const r = svg.getBoundingClientRect(); return {x:e.clientX-r.left,y:e.clientY-r.top};};
    const usableRect=()=>({left:22,right:Math.max(23,svg.clientWidth-22),top:Math.min(svg.clientHeight-70,controls.offsetTop+controls.offsetHeight+20),bottom:svg.clientHeight-24});
    const center = () => {const r=usableRect();return toPaper({x:(r.left+r.right)/2,y:(r.top+r.bottom)/2},getView());};
    const commit = shapes => {if (!history.replace(shapes)) {announce('El cuaderno está lleno. Borra algunos trazos para continuar.');return;} save(); render(); update();};
    function save() {
      try {localStorage.setItem(KEY,JSON.stringify({version:1,shapes:history.shapes}));storageOK=true;} catch (_) {storageOK=false;}
    }
    function announce(message) {controls.querySelector('[data-paper-status]').textContent=message;}
    function bring(which,paired=false) {
      const c=center(), k=getView().k;
      if(isTriangle(which)){
        const side=which==='escuadra'?-1:1;
        if(paired){c.x+=side*Math.min(72,svg.clientWidth*.16)/k;c.y+=side*18/k;}
        if(!triangles[which])triangles[which]={kind:which,c,size:Math.min(which==='cartabon'?250:200,svg.clientWidth*(paired?.36:.5),svg.clientHeight*.36)/k,angle:which==='escuadra'?-.12:.22,flipped:false,edge:0,support:null,visible:true};
        else {triangles[which].c=c;triangles[which].visible=true;triangles[which].support=null;}
      } else if (which==='transportador') {
        if (!pro) pro={c,r:Math.min(145,svg.clientWidth*.32,svg.clientHeight*.24)/k,frame:0,edge:Math.PI/4,visible:true};
        else {pro.c=c;pro.visible=true;}
      } else {
        if (!compass) compass={a:{x:c.x-65/k,y:c.y+25/k},b:{x:c.x+65/k,y:c.y+25/k},locked:false,visible:true};
        else {const mid={x:(compass.a.x+compass.b.x)/2,y:(compass.a.y+compass.b.y)/2};compass=translateCompass(compass,c.x-mid.x,c.y-mid.y);compass.visible=true;}
      }
    }
    function instrumentPoints(which){
      if(isTriangle(which))return triangles[which]?trianglePoints(triangles[which]):[];
      if(which==='transportador'&&pro)return[{x:pro.c.x-pro.r*1.22,y:pro.c.y-pro.r*1.22},{x:pro.c.x+pro.r*1.22,y:pro.c.y+pro.r*1.22}];
      if(which==='compas'&&compass){const {a,b}=compass;return[a,b,{x:(a.x+b.x)/2+(b.y-a.y)*.55,y:(a.y+b.y)/2-(b.x-a.x)*.55}];}
      return[];
    }
    function outside(which){const pts=instrumentPoints(which);if(!pts.length)return true;const b=boundsInView(pts,getView()),r=usableRect();return b.left<r.left||b.right>r.right||b.top<r.top||b.bottom>r.bottom;}
    function recover(which){
      const v=getView(),r=usableRect();
      if(isTriangle(which)){triangles[which]=fitTriangleInView(triangles[which],v,r);return;}
      if(which==='transportador')pro.r=Math.min(pro.r,Math.min(r.right-r.left,r.bottom-r.top)/(2.44*v.k));
      const d=offsetToFit(boundsInView(instrumentPoints(which),v),r);
      if(which==='transportador')pro.c={x:pro.c.x+d.x/v.k,y:pro.c.y+d.y/v.k};
      if(which==='compas')compass=translateCompass(compass,d.x/v.k,d.y/v.k);
    }
    function showOnly(next){
      const wanted=instrumentVisibility(next,pairMode);
      if(pro)pro.visible=wanted.includes('transportador');if(compass)compass.visible=wanted.includes('compas');
      for(const [kind,t] of Object.entries(triangles))if(t){t.visible=wanted.includes(kind);if(!t.visible)t.support=null;}
    }
    function select(next,{reveal=false}={}) {
      const changed=tool!==next;
      pairMode=pairMode&&isTriangle(next);
      if(changed){controls.querySelectorAll('[data-more-options]').forEach(d=>d.open=false);controls.scrollTop=0;}
      const previousVisible=next==='transportador'?pro?.visible:next==='compas'?compass?.visible:triangles[next]?.visible;
      tool=next;pending=null;cursor=null;arcMode=false;
      showOnly(next);
      update();
      if (next==='transportador' || next==='compas') {
        const instrument=next==='transportador'?pro:compass;
        if (!instrument || !previousVisible) bring(next);
      }
      if(isTriangle(next)&&(!triangles[next]||!previousVisible))bring(next);
      if(reveal&&physicalTools.includes(next)&&outside(next)){
        if(pairMode){pairMode=false;showOnly(next);triangles[next].support=null;}
        recover(next);
      }
      render();update();
    }
    function requestTool(next){
      stopMotion();
      if(next===tool&&physicalTools.includes(next)&&!outside(next))select('mover');
      else select(next,{reveal:true});
    }
    function recoverPair(){
      const v=getView(),r=usableRect(),all=Object.values(triangles),b=boundsInView(all.flatMap(trianglePoints),v);
      const factor=Math.min(1,(r.right-r.left)/(b.right-b.left),(r.bottom-r.top)/(b.bottom-b.top));
      const anchor=toPaper({x:(b.left+b.right)/2,y:(b.top+b.bottom)/2},v);
      for(const t of all){t.c={x:anchor.x+(t.c.x-anchor.x)*factor,y:anchor.y+(t.c.y-anchor.y)*factor};t.size*=factor;}
      const d=offsetToFit(boundsInView(all.flatMap(trianglePoints),v),r);
      for(const t of all)t.c={x:t.c.x+d.x/v.k,y:t.c.y+d.y/v.k};
    }
    function openPair(reposition=false){
      const selected=isTriangle(tool)?tool:'escuadra',seen={escuadra:triangles.escuadra?.visible,cartabon:triangles.cartabon?.visible};
      pairMode=true;tool=selected;pending=null;arcMode=false;showOnly(tool);update();
      for(const kind of ['escuadra','cartabon'])if(reposition||!seen[kind]||!triangles[kind]||outside(kind))bring(kind,true);
      recoverPair();render();update();
    }
    function update() {
      rail.querySelectorAll('[data-paper-tool]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.paperTool===tool));
      rail.querySelector('[data-paper-action="undo"]').disabled=!history.canUndo;
      rail.querySelector('[data-paper-action="clear"]').disabled=!history.shapes.length;
      controls.querySelector('[data-paper-title]').textContent=names[tool];
      controls.querySelector('[data-paper-tip]').textContent=tips[tool];
      controls.querySelector('[data-pro-actions]').hidden=tool!=='transportador';
      controls.querySelector('[data-compass-actions]').hidden=tool!=='compas';
      controls.querySelector('[data-triangle-actions]').hidden=!isTriangle(tool);
      controls.querySelector('[data-kit-actions]').hidden=tool!=='mover';
      controls.querySelector('[data-paper-action="dismiss"]').hidden=!physicalTools.includes(tool);
      if(isTriangle(tool)){
        const t=triangles[tool],select=controls.querySelector('[data-triangle-edge]');
        select.innerHTML=edgeNames(tool).map((name,i)=>`<option value="${i}">${name}</option>`).join('');select.value=t?.edge||0;
        const supported=!!t?.support,button=controls.querySelector('[data-paper-action="triangle-support"]');
        button.textContent=supported?'Soltar apoyo':'Apoyar en '+(tool==='escuadra'?'cartabón':'escuadra');button.setAttribute('aria-pressed',supported);
        button.hidden=!pairMode;
        controls.querySelector('[data-triangle-note]').textContent=supported?'Apoyo activo: desliza el asa central. El borde azul mantiene su dirección.':'El borde azul es el de trazo. Las divisiones no representan millas.';
        controls.querySelector('[data-paper-action="triangle-pair-toggle"]').textContent=pairMode?'Usar solo este útil':'Usar con '+(tool==='escuadra'?'cartabón':'escuadra');
        controls.querySelector('[data-paper-action="triangle-pair-toggle"]').setAttribute('aria-pressed',pairMode);
      }
      const lock=controls.querySelector('[data-paper-action="lock"]');
      lock.setAttribute('aria-pressed',!!compass?.locked);lock.textContent=compass?.locked?'Apertura fija ✓':'Fijar apertura';
      const arc=controls.querySelector('[data-paper-action="arc"]');
      arc.setAttribute('aria-pressed',arcMode);arc.textContent=arcMode?'Dibujando arco ✓':'Trazar arco';
      controls.querySelector('[data-paper-status]').textContent=storageOK?`${history.shapes.length} ${history.shapes.length===1?'trazo':'trazos'} · Guardado en este navegador`:'No se ha podido guardar. Mantén esta pestaña abierta para conservar los trazos.';
      svg.dataset.tool=tool;
    }
    function handle(name,p,label,color='#2563eb') {
      const k=getView().k,r=10/k;
      return `<g data-handle="${name}" role="button" tabindex="0" aria-label="${label}" class="paper-handle"><title>${label}. Arrastra o usa las flechas del teclado.</title><circle cx="${p.x}" cy="${p.y}" r="${r+5/k}" fill="transparent"/><circle cx="${p.x}" cy="${p.y}" r="${r}" fill="rgba(255,255,255,.65)" stroke="${color}"/><path d="M${p.x-4/k} ${p.y}h${8/k}M${p.x} ${p.y-4/k}v${8/k}" stroke="${color}"/></g>`;
    }
    const polar=(c,r,a)=>({x:c.x+Math.sin(a)*r,y:c.y-Math.cos(a)*r});
    const line=(a,b,extra='')=>`<line x1="${a.x}" y1="${a.y}" x2="${b.x}" y2="${b.y}" ${extra}/>`;
    function shape(s,preview=false) {
      const extra=`class="paper-pencil${preview?' paper-preview':''}"`;
      if(s.type==='point'){const r=4/getView().k;return `<path d="M${s.p.x-r} ${s.p.y}h${r*2}M${s.p.x} ${s.p.y-r}v${r*2}" ${extra}/>`;}
      if(s.type==='line')return line(s.a,s.b,extra);
      if(s.type==='circle')return `<circle cx="${s.c.x}" cy="${s.c.y}" r="${s.r}" ${extra}/>`;
      return `<polyline points="${s.points.map(p=>`${p.x},${p.y}`).join(' ')}" ${extra}/>`;
    }
    function render() {
      if (!active) return;
      const v=getView(), k=v.k;
      svg.setAttribute('viewBox',`0 0 ${svg.clientWidth} ${svg.clientHeight}`);
      let h=history.shapes.map(s=>shape(s)).join('');
      if(pending){h+=shape({type:'point',p:pending},true);if(cursor)h+=shape({type:'line',a:pending,b:cursor},true);}
      if(drag?.arc?.length>1)h+=shape({type:'arc',points:drag.arc},true);
      h=`<g class="paper-traces">${h}</g>`;
      const triangleOrder=Object.keys(triangles).sort((a,b)=>(a===tool?1:0)-(b===tool?1:0));
      for(const kind of triangleOrder){
        const t=triangles[kind];if(!t?.visible)continue;
        const pts=trianglePoints(t),title=kind==='escuadra'?'escuadra':'cartabón',color=kind==='escuadra'?'#2b708e':'#927135';
        const outer=pts.map(p=>`${p.x},${p.y}`).join(' '),inner=pts.map(p=>`${t.c.x+(p.x-t.c.x)*.64},${t.c.y+(p.y-t.c.y)*.64}`).join(' ');
        h+=`<g class="paper-triangle" data-triangle="${kind}"><path d="M${outer}Z M${inner}Z" fill="${kind==='escuadra'?'rgba(171,218,239,.34)':'rgba(243,211,147,.34)'}" fill-rule="evenodd" stroke="${color}" stroke-width="1.2"/>`;
        for(let i=0;i<3;i++){
          const a=pts[i],b=pts[(i+1)%3],edge=minus(b,a),span=length(a,b),mid={x:(a.x+b.x)/2,y:(a.y+b.y)/2};
          const inward=minus(t.c,mid),normalLength=length({x:0,y:0},inward),n={x:inward.x/normalLength,y:inward.y/normalLength};
          const chosen=t.edge===i,support=t.support?.ownEdge===i;
          h+=line(a,b,`stroke="${support?'#18745e':chosen?'#2563eb':color}" stroke-width="${chosen||support?2.5:1}"`);
          h+=line(a,b,`stroke="transparent" stroke-width="16" data-triangle-edge="${i}" data-triangle-kind="${kind}" role="button" tabindex="0" aria-label="Elegir ${edgeNames(kind)[i]} de ${title}" class="paper-triangle-edge"`);
          const divisions=Math.max(5,Math.min(40,Math.round(span/t.size*16)));
          for(let tick=1;tick<divisions;tick++){
            const a0={x:a.x+edge.x*tick/divisions,y:a.y+edge.y*tick/divisions},len=t.size*(tick%4===0?.035:.018);
            h+=line(a0,{x:a0.x+n.x*len,y:a0.y+n.y*len},`stroke="${color}" opacity=".65" pointer-events="none"`);
          }
        }
        const angles=kind==='escuadra'?['90°','45°','45°']:['90°','30°','60°'];
        pts.forEach((p,i)=>{const label={x:p.x+(t.c.x-p.x)*.22,y:p.y+(t.c.y-p.y)*.22};h+=`<text x="${label.x}" y="${label.y}" font-size="${11/k}" text-anchor="middle" dominant-baseline="central" fill="${color}" pointer-events="none">${angles[i]}</text>`;});
        h+=handle(`${kind}-move`,t.c,`Mover ${title}${t.support?' sobre el apoyo':''}`,color);
        h+=handle(`${kind}-rotate`,pts[1],`Girar ${title}`);
        h+=handle(`${kind}-size`,pts[2],`Cambiar tamaño de ${title}`,'#64748b');h+='</g>';
      }
      if(pro?.visible){
        const {c,r,frame,edge}=pro;
        h+=`<g class="paper-protractor"><circle cx="${c.x}" cy="${c.y}" r="${r}" fill="rgba(255,255,255,.38)" stroke="#64748b"/>`;
        for(let d=0;d<360;d++){
          const a=frame+d*Math.PI/180;
          h+=line(polar(c,r*(d%10===0?.88:d%5===0?.93:.965),a),polar(c,r,a),'stroke="#334155"');
          if(d%10===0){const p=polar(c,r*.78,a);h+=`<text x="${p.x}" y="${p.y}" font-size="${Math.min(13,Math.max(8,r*k*.075))/k}" text-anchor="middle" dominant-baseline="central" fill="#1e293b">${d}</text>`;}
        }
        h+=line(polar(c,r*1.22,edge+Math.PI),polar(c,r*1.22,edge),'stroke="rgba(37,99,235,.14)" stroke-width="28"');
        h+=line(polar(c,r*1.22,edge+Math.PI),polar(c,r*1.22,edge),'stroke="#2563eb"');
        h+=line(polar(c,r*.66,frame),polar(c,r*.66,frame+Math.PI),'stroke="#64748b" stroke-dasharray="4 4"');
        h+=handle('pro-move',c,'Mover transportador');
        h+=handle('pro-frame',polar(c,r*1.12,frame+Math.PI),'Alinear el aro con un meridiano','#64748b');
        h+=handle('pro-edge',polar(c,r*1.22,edge),'Girar regla');
        h+=handle('pro-size',polar(c,r,frame+Math.PI/2),'Cambiar tamaño del transportador','#64748b');
        h+='</g>';
      }
      if(compass?.visible){
        const {a,b}=compass,mid={x:(a.x+b.x)/2,y:(a.y+b.y)/2},r=length(a,b);
        const hinge={x:mid.x+(b.y-a.y)*.55,y:mid.y-(b.x-a.x)*.55};
        h+=`<g class="paper-compass">${line(a,hinge,'stroke="#475569" stroke-width="5"')}${line(b,hinge,'stroke="#475569" stroke-width="5"')}${line(a,b,'stroke="#64748b" stroke-dasharray="3 5"')}`;
        if(arcMode)h+=`<circle cx="${a.x}" cy="${a.y}" r="${r}" fill="none" stroke="#2563eb" stroke-dasharray="3 7" opacity=".35"/>`;
        h+=handle('compass-move',hinge,'Trasladar compás sin cambiar apertura','#475569');
        h+=handle('compass-a',a,'Mover punta fija del compás','#475569');
        h+=handle('compass-b',b,arcMode?'Dibujar arco con la punta de lápiz':'Mover punta de lápiz');
        h+=`<text x="${a.x-17/k}" y="${a.y+22/k}" class="paper-tip-label" font-size="${11/k}">A</text><text x="${b.x+12/k}" y="${b.y+22/k}" class="paper-tip-label" font-size="${11/k}">B</text>`;
        h+='</g>';
      }
      const focus=document.activeElement?.closest('[data-handle]')?.dataset.handle;
      const edgeFocus=document.activeElement?.closest('[data-triangle-edge]')?.dataset;
      svg.innerHTML=`<g transform="translate(${v.tx} ${v.ty}) scale(${k})">${h}</g>`;
      const activeInstrument=isTriangle(tool)?svg.querySelector(`[data-triangle="${tool}"]`):svg.querySelector(tool==='compas'?'.paper-compass':tool==='transportador'?'.paper-protractor':'.paper-no-instrument');
      if(activeInstrument)svg.firstElementChild.append(activeInstrument);
      if(focus)svg.querySelector(`[data-handle="${focus}"]`)?.focus({preventScroll:true});
      if(edgeFocus)svg.querySelector(`[data-triangle-kind="${edgeFocus.triangleKind}"][data-triangle-edge="${edgeFocus.triangleEdge}"]`)?.focus({preventScroll:true});
    }
    function moveHandle(name,p,origin,start) {
      const dx=p.x-start.x,dy=p.y-start.y;
      const [kind,part]=name.split('-');
      if(isTriangle(kind)){
        const t=origin.triangles[kind];
        if(part==='move')triangles[kind]=t.support?slideTriangle(t,dx,dy,origin.triangles[t.support.other]):{...t,c:{x:t.c.x+dx,y:t.c.y+dy}};
        if(part==='rotate')triangles[kind]={...t,support:null,angle:t.angle+Math.atan2(p.y-t.c.y,p.x-t.c.x)-Math.atan2(start.y-t.c.y,start.x-t.c.x)};
        if(part==='size')triangles[kind]={...t,support:null,size:Math.max(75/getView().k,Math.min(600/getView().k,t.size*length(t.c,p)/length(t.c,start)))};
        return;
      }
      if(name==='pro-move')pro.c={x:origin.pro.c.x+dx,y:origin.pro.c.y+dy};
      if(name==='pro-frame')pro.frame=Math.atan2(p.x-pro.c.x,pro.c.y-p.y)-Math.PI;
      if(name==='pro-edge')pro.edge=Math.atan2(p.x-pro.c.x,pro.c.y-p.y);
      if(name==='pro-size')pro.r=Math.max(65/getView().k,Math.min(500/getView().k,length(pro.c,p)));
      if(name==='compass-move')compass=translateCompass(origin.compass,dx,dy);
      if(name==='compass-a' || name==='compass-b'){
        const key=name==='compass-a'?'a':'b',other=key==='a'?'b':'a';
        compass[key]=compass.locked?fixedTip(compass[other],p,length(origin.compass.a,origin.compass.b),origin.compass[key]):p;
      }
    }
    function detachDependents(kind){for(const t of Object.values(triangles))if(t?.support?.other===kind)t.support=null;}
    function chooseEdge(kind,index){
      select(kind);triangles[kind].edge=+index;triangles[kind].support=null;detachDependents(kind);render();update();
    }
    svg.addEventListener('pointerdown',e=>{
      if(!active)return;e.preventDefault();stopMotion();svg.setPointerCapture(e.pointerId);
      const s=local(e),p=toPaper(s,getView());pointers.set(e.pointerId,s);
      if(pointers.size===2){const [a,b]=[...pointers.values()];pinch={d:length(a,b),mid:{x:(a.x+b.x)/2,y:(a.y+b.y)/2}};drag=null;pending=null;render();return;}
      if(pointers.size!==1)return;
      const name=e.target.closest('[data-handle]')?.dataset.handle;
      const edgeTarget=e.target.closest('[data-triangle-edge]'),edge=edgeTarget?{kind:edgeTarget.dataset.triangleKind,index:edgeTarget.dataset.triangleEdge}:null;
      if(name&&isTriangle(name.split('-')[0])){
        const [kind,part]=name.split('-');select(kind);detachDependents(kind);if(part!=='move')triangles[kind].support=null;update();
      }
      drag={s,p,last:s,moved:false,name,edge,pan:!!edge||e.button===1||e.altKey||(!name&&['mover','transportador','compas','escuadra','cartabon'].includes(tool)),origin:JSON.parse(JSON.stringify({pro,compass,triangles}))};
      if(name==='compass-b'&&arcMode){compass.locked=true;drag.arc=[{...compass.b}];update();}
    });
    svg.addEventListener('pointermove',e=>{
      if(!active)return;
      const s=local(e),p=toPaper(s,getView());cursor=p;
      if(pointers.has(e.pointerId))pointers.set(e.pointerId,s);
      if(pointers.size===2&&pinch){
        const [a,b]=[...pointers.values()],d=length(a,b),mid={x:(a.x+b.x)/2,y:(a.y+b.y)/2};
        if(pinch.d>0&&d>0)zoomAt(pinch.mid.x,pinch.mid.y,d/pinch.d);
        panBy(mid.x-pinch.mid.x,mid.y-pinch.mid.y);pinch={d,mid};return;
      }
      if(drag&&pointers.size===1){
        if(length(s,drag.s)>4)drag.moved=true;
        if(drag.name){moveHandle(drag.name,p,drag.origin,drag.p);if(drag.arc&&length(drag.arc.at(-1),compass.b)*getView().k>2&&drag.arc.length<2000)drag.arc.push({...compass.b});}
        else if(drag.pan){panBy(s.x-drag.last.x,s.y-drag.last.y);}
        else if(tool==='recta'&&drag.moved&&!pending)pending=drag.p;
        drag.last=s;
      }
      render();
    });
    function up(e) {
      if(!active)return;
      const had=pointers.size;pointers.delete(e.pointerId);
      if(had===1&&drag&&e.type==='pointerup'){
        const p=toPaper(local(e),getView());
        if(drag.edge&&!drag.moved)chooseEdge(drag.edge.kind,drag.edge.index);
        else if(drag.arc?.length>1)commit([...history.shapes,{type:'arc',points:drag.arc}]);
        else if(!drag.name&&!drag.pan){
          if(tool==='punto'&&!drag.moved)commit([...history.shapes,{type:'point',p}]);
          if(tool==='recta'){
            if(pending&&length(pending,p)*getView().k>2){commit([...history.shapes,{type:'line',a:pending,b:p}]);pending=null;}
            else if(!pending)pending=p;
          }
          if(tool==='borrar'){
            let index=-1,best=12/getView().k;
            history.shapes.forEach((s,i)=>{const d=hitDistance(p,s);if(d<=best){best=d;index=i;}});
            if(index>=0)commit(history.shapes.filter((_,i)=>i!==index));
          }
        }
      }
      drag=null;pinch=null;
      // A remaining finger after a pinch can move the paper, never create a trace.
      if(pointers.size===1){const [s]=[...pointers.values()];drag={s,p:toPaper(s,getView()),last:s,moved:true,pan:true};}
      render();
    }
    svg.addEventListener('pointerup',up);svg.addEventListener('pointercancel',up);
    svg.addEventListener('lostpointercapture',e=>{if(pointers.has(e.pointerId))up({pointerId:e.pointerId,type:'pointercancel'});});
    svg.addEventListener('wheel',e=>{if(!active)return;e.preventDefault();const p=local(e);stopMotion();zoomAt(p.x,p.y,Math.exp(-e.deltaY*(e.deltaMode?.05:.0022)));},{passive:false});
    svg.addEventListener('contextmenu',e=>e.preventDefault());
    svg.addEventListener('keydown',e=>{
      const edge=e.target.closest('[data-triangle-edge]');
      if(edge&&['Enter',' '].includes(e.key)){e.preventDefault();e.stopPropagation();chooseEdge(edge.dataset.triangleKind,edge.dataset.triangleEdge);return;}
      const name=e.target.closest('[data-handle]')?.dataset.handle;
      if(!name||!e.key.startsWith('Arrow'))return;
      e.preventDefault();e.stopPropagation();
      const kind=name.split('-')[0];if(isTriangle(kind)){detachDependents(kind);if(!name.endsWith('-move'))triangles[kind].support=null;}
      const v=getView(),step=(e.altKey?.1:e.shiftKey?10:1)/v.k,origin=JSON.parse(JSON.stringify({pro,compass,triangles}));
      let start;
      if(name==='pro-move')start=pro.c;
      if(name==='pro-frame')start=polar(pro.c,pro.r*1.12,pro.frame+Math.PI);
      if(name==='pro-edge')start=polar(pro.c,pro.r*1.22,pro.edge);
      if(name==='pro-size')start=polar(pro.c,pro.r,pro.frame+Math.PI/2);
      if(name==='compass-move')start={x:0,y:0};
      if(name==='compass-a')start=compass.a;
      if(name==='compass-b')start=compass.b;
      if(isTriangle(kind)){const t=triangles[kind],pts=trianglePoints(t);start=name.endsWith('-move')?t.c:name.endsWith('-rotate')?pts[1]:pts[2];}
      moveHandle(name,{x:start.x+(e.key==='ArrowLeft'?-step:e.key==='ArrowRight'?step:0),y:start.y+(e.key==='ArrowUp'?-step:e.key==='ArrowDown'?step:0)},origin,start);render();update();
    });
    function action(action) {
      stopMotion();
      if(action==='undo'){pending=null;if(history.undo())save();}
      if(action==='clear'&&history.shapes.length){pending=null;commit([]);}
      if(action==='lock'&&compass){compass.locked=!compass.locked;arcMode=false;}
      if(action==='arc'&&compass){arcMode=!arcMode;if(arcMode)compass.locked=true;}
      if(action==='circle'&&compass){const r=length(compass.a,compass.b);if(r*getView().k>2)commit([...history.shapes,{type:'circle',c:{...compass.a},r}]);}
      if(action==='compass-marks'&&compass)commit([...history.shapes,{type:'point',p:{...compass.a}},{type:'point',p:{...compass.b}}]);
      if(action==='compass-swap'&&compass){[compass.a,compass.b]=[compass.b,compass.a];arcMode=false;}
      if(action==='rule'&&pro)commit([...history.shapes,{type:'line',a:polar(pro.c,pro.r*3,pro.edge+Math.PI),b:polar(pro.c,pro.r*3,pro.edge)}]);
      if(action==='triangle-pair')openPair(true);
      if(action==='triangle-pair-toggle'){if(pairMode){pairMode=false;select(tool);}else openPair();}
      if(action==='triangle-flip'&&isTriangle(tool)){triangles[tool].flipped=!triangles[tool].flipped;triangles[tool].support=null;detachDependents(tool);}
      if(action==='triangle-support'&&isTriangle(tool)){
        const t=triangles[tool],other=tool==='escuadra'?'cartabon':'escuadra';
        if(t.support)t.support=null;
        else{if(!pairMode||!triangles[other]?.visible)openPair();triangles[other].support=null;triangles[tool]=supportTriangle(triangles[tool],triangles[other]);recoverPair();}
      }
      if(['triangle-draw','triangle-extend'].includes(action)&&isTriangle(tool)){
        let {a,b}=triangleEdge(triangles[tool]);
        if(action==='triangle-extend'){const d=length(a,b),u={x:(b.x-a.x)/d,y:(b.y-a.y)/d},c={x:(a.x+b.x)/2,y:(a.y+b.y)/2},span=6100;a={x:c.x-u.x*span,y:c.y-u.y*span};b={x:c.x+u.x*span,y:c.y+u.y*span};}
        commit([...history.shapes,{type:'line',a,b}]);
      }
      if(action==='bring'){if(isTriangle(tool)&&pairMode)openPair(true);else{if(isTriangle(tool))detachDependents(tool);const which=isTriangle(tool)||tool==='compas'?tool:'transportador';bring(which);recover(which);}}
      if(action==='hide'||action==='dismiss')select('mover');
      render();update();
    }
    [rail,controls].forEach(el=>el.addEventListener('click',e=>{
      const b=e.target.closest('button');if(!b)return;
      if(b.dataset.paperTool)requestTool(b.dataset.paperTool);
      if(b.dataset.paperAction)action(b.dataset.paperAction);
    }));
    controls.querySelector('[data-triangle-edge]').addEventListener('change',e=>{if(isTriangle(tool))chooseEdge(tool,e.target.value);});
    return {
      get active(){return active;},
      setActive(value){active=value;svg.toggleAttribute('hidden',!active);controls.hidden=!active;pointers.clear();drag=null;pending=null;pinch=null;if(active){select('mover');}else svg.innerHTML='';},
      render,
      key(e){
        if(!active)return;
        if(e.key==='Escape'){e.preventDefault();pending=null;arcMode=false;stopMotion();select('mover');return;}
        if(e.target.closest('input,select,textarea,summary,[data-handle]'))return;
        if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='z'){e.preventDefault();action('undo');return;}
        if(e.ctrlKey||e.metaKey||e.altKey)return;
        const keys={v:'mover',r:'recta',p:'punto',t:'transportador',c:'compas',e:'escuadra',a:'cartabon',x:'borrar'};
        if(keys[e.key.toLowerCase()]){e.preventDefault();if(!e.repeat)requestTool(keys[e.key.toLowerCase()]);}
        if(e.key==='+'||e.key==='=')zoomAt(svg.clientWidth/2,svg.clientHeight/2,1.4);
        if(e.key==='-')zoomAt(svg.clientWidth/2,svg.clientHeight/2,1/1.4);
        if(e.key.startsWith('Arrow')){e.preventDefault();panBy(e.key==='ArrowLeft'?90:e.key==='ArrowRight'?-90:0,e.key==='ArrowUp'?90:e.key==='ArrowDown'?-90:0);}
      }
    };
  }
  return {mount,toPaper,toScreen,fixedTip,translateCompass,trianglePoints,triangleEdge,supportTriangle,slideTriangle,instrumentVisibility,fitTriangleInView,hitDistance,restore,createHistory};
});
