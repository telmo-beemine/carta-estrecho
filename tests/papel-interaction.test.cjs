const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const P=require('../carta/papel.js');

// Exercise the real controller with its event targets; no copy of tool-selection logic.
function fixture(){
  function node(){return{dataset:{},hidden:false,disabled:false,open:false,value:'',innerHTML:'',textContent:'',listeners:{},setAttribute(k,v){this[k]=String(v);},toggleAttribute(k,value){this[k]=value;},addEventListener(type,fn){this.listeners[type]=fn;}};}
  const nodes=new Map(),get=selector=>{if(!nodes.has(selector))nodes.set(selector,node());return nodes.get(selector);};
  const rail=node(),controls=node(),svg=node();
  rail.querySelector=get;rail.querySelectorAll=()=>[];
  controls.querySelector=get;controls.querySelectorAll=()=>[];controls.offsetTop=8;controls.offsetHeight=120;controls.scrollTop=0;
  svg.clientWidth=320;svg.clientHeight=560;svg.querySelector=()=>null;
  const saved=JSON.stringify({version:1,shapes:[{type:'point',p:{x:100,y:200}}]});let writes=0;
  const context=vm.createContext({module:{exports:{}},document:{activeElement:null},localStorage:{getItem:()=>saved,setItem:()=>writes++}});
  vm.runInContext(fs.readFileSync(path.join(__dirname,'../carta/papel.js'),'utf8'),context);
  const view={k:.12,tx:20,ty:60},controller=context.module.exports.mount({svg,rail,controls,getView:()=>view,panBy(){},zoomAt(){},stopMotion(){}});
  controller.setActive(true);
  const click=(el,dataset)=>el.listeners.click({target:{closest:()=>({dataset})}});
  return{svg,view,controller,get,writes:()=>writes,tool:name=>click(rail,{paperTool:name}),action:name=>click(controls,{paperAction:name})};
}
function shown(f){const html=f.svg.innerHTML;return['transportador','compas','escuadra','cartabon'].filter(k=>html.includes(k==='transportador'?'class="paper-protractor"':k==='compas'?'class="paper-compass"':`data-triangle="${k}"`));}

test('cold toolbar selection opens each triangle and removes the protractor immediately',()=>{
  const f=fixture();f.tool('transportador');assert.deepEqual(shown(f),['transportador']);
  f.tool('escuadra');assert.deepEqual(shown(f),['escuadra']);
  f.tool('cartabon');assert.deepEqual(shown(f),['cartabon']);
  f.tool('compas');assert.deepEqual(shown(f),['compas']);
  f.tool('mover');assert.deepEqual(shown(f),[]);assert.equal(f.writes(),0);
});
test('pressing the active tool again and the explicit dismiss control both put it away',()=>{
  const f=fixture();f.tool('escuadra');f.tool('escuadra');assert.deepEqual(shown(f),[]);
  f.tool('cartabon');f.action('dismiss');assert.deepEqual(shown(f),[]);
  assert.equal(f.get('[data-paper-action="dismiss"]').hidden,true);
});
test('Escape puts away the tool even after choosing a border in the dropdown',()=>{
  const f=fixture();f.tool('cartabon');
  f.controller.key({key:'Escape',target:{closest:()=>({tagName:'SELECT'})},preventDefault(){}});
  assert.deepEqual(shown(f),[]);assert.equal(f.writes(),0);
});
test('two triangles stay together only after the explicit pair action and leave together',()=>{
  const f=fixture();f.action('triangle-pair');assert.deepEqual(shown(f),['escuadra','cartabon']);
  f.tool('cartabon');assert.deepEqual(shown(f),['escuadra','cartabon']);
  f.tool('transportador');assert.deepEqual(shown(f),['transportador']);
  f.tool('escuadra');assert.deepEqual(shown(f),['escuadra']);
  f.action('triangle-pair-toggle');assert.deepEqual(shown(f),['escuadra','cartabon']);
  f.action('triangle-pair-toggle');assert.deepEqual(shown(f),['escuadra']);
  f.action('dismiss');assert.deepEqual(shown(f),[]);assert.equal(f.writes(),0);
});
test('selecting a triangle after zooming and panning recovers it below the controls',()=>{
  const f=fixture();f.tool('escuadra');f.view.k=4;f.view.tx=-10000;f.view.ty=-9000;
  // Already active but outside the viewport: one click recovers, instead of hiding it.
  f.tool('escuadra');assert.deepEqual(shown(f),['escuadra']);
  const path=f.svg.innerHTML.match(/data-triangle="escuadra"><path d="M([^Z]+)Z/)[1];
  const points=path.trim().split(/\s+/).map(v=>{const [x,y]=v.split(',').map(Number);return P.toScreen({x,y},f.view);});
  assert.equal(points.length,3);
  for(const p of points){assert.ok(p.x>=22-1e-7&&p.x<=298+1e-7);assert.ok(p.y>=148-1e-7&&p.y<=536+1e-7);}
});
