const {test}=require('node:test');
const assert=require('node:assert/strict');
const P=require('../carta/papel.js');
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-8,`${a} ≠ ${b}`);
const distance=(a,b)=>Math.hypot(b.x-a.x,b.y-a.y);

test('paper anchors survive arbitrary pan and zoom with no geographic conversion',()=>{
  const p={x:327.314159,y:2388.271828};
  for(const k of [.07,.23,1,6])for(const tx of [-1200,0,500]){
    const v={k,tx,ty:-776.3},restored=P.toPaper(P.toScreen(p,v),v);
    near(restored.x,p.x);near(restored.y,p.y);
    const next={k:k*1.7,tx:tx+90,ty:38};
    near(distance(P.toScreen(p,next),P.toScreen({...p,x:p.x+120},next)),120*next.k);
  }
});
test('locked compass keeps its opening through a full sweep and a transfer to the margin',()=>{
  const c={a:{x:900,y:1000},b:{x:1100,y:950},locked:true};
  const radius=distance(c.a,c.b);
  for(let i=0;i<360;i++){
    const a=i*Math.PI/180,target={x:c.a.x+700*Math.sin(a),y:c.a.y+700*Math.cos(a)};
    const tip=P.fixedTip(c.a,target,radius,c.b);
    near(distance(c.a,tip),radius);
    const moved=P.translateCompass({...c,b:tip},-600,1200);
    near(distance(moved.a,moved.b),radius);assert.equal(moved.locked,true);
  }
  assert.deepEqual(P.fixedTip(c.a,c.a,radius,c.b),c.b);
  assert.deepEqual(c.a,{x:900,y:1000});
});
test('eraser hits pencil geometry including limited arcs and segment endpoints',()=>{
  near(P.hitDistance({x:50,y:3},{type:'line',a:{x:0,y:0},b:{x:100,y:0}}),3);
  near(P.hitDistance({x:104,y:3},{type:'line',a:{x:0,y:0},b:{x:100,y:0}}),5);
  near(P.hitDistance({x:0,y:8},{type:'circle',c:{x:0,y:0},r:10}),2);
  const arc={type:'arc',points:[{x:10,y:0},{x:7,y:7},{x:0,y:10}]};
  assert.ok(P.hitDistance({x:-10,y:0},arc)>10);
  near(P.hitDistance({x:7,y:7},arc),0);
});
test('manual notebook restores supported strokes and rejects corrupt or oversized data',()=>{
  const shapes=[{type:'point',p:{x:1.123,y:2.456}},{type:'circle',c:{x:100,y:100},r:23.345},{type:'arc',points:[{x:0,y:0},{x:3,y:4}]}];
  assert.deepEqual(P.restore(JSON.stringify({version:1,shapes})),shapes);
  for(const raw of ['<script>',null,'{}',JSON.stringify({version:2,shapes}),JSON.stringify({version:1,shapes:[{type:'point',p:{x:'12',y:0}}]}),JSON.stringify({version:1,shapes:Array(501).fill(shapes[0])})])assert.deepEqual(P.restore(raw),[]);
});
test('undo restores erased strokes and an entire cleared notebook, without crossing notebooks',()=>{
  const assisted=[{id:7,t:'pt'}],first={type:'point',p:{x:1,y:2}},second={type:'point',p:{x:5,y:6}};
  const h=P.createHistory([first]);h.replace([first,second]);h.replace([second]);h.replace([]);
  assert.deepEqual(h.shapes,[]);assert.ok(h.undo());assert.deepEqual(h.shapes,[second]);
  h.undo();assert.deepEqual(h.shapes,[first,second]);h.undo();assert.deepEqual(h.shapes,[first]);
  assert.equal(h.undo(),false);assert.equal(h.replace([{type:'ray'}]),false);
  assert.deepEqual(assisted,[{id:7,t:'pt'}]);
});

const triangle=(kind,extra={})=>({kind,c:{x:1400,y:1800},size:800,angle:.37,edge:0,flipped:false,visible:true,support:null,...extra});
const subtract=(a,b)=>({x:a.x-b.x,y:a.y-b.y});
const cross=(a,b)=>a.x*b.y-a.y*b.x;
test('the two physical triangles retain exact 45° and 30°/60° corners through rotation, reflection and zoom',()=>{
  for(const kind of ['escuadra','cartabon'])for(const flipped of [true,false])for(const angle of [-2.1,0,.8,4.6]){
    const t=triangle(kind,{flipped,angle}),[a,b,c]=P.trianglePoints(t),ab=distance(a,b),ac=distance(a,c),bc=distance(b,c);
    near(ab,t.size);near(ab/ac,kind==='cartabon'?Math.sqrt(3):1);near(bc*bc,ab*ab+ac*ac);
    const u=subtract(a,b),v=subtract(c,b),cos=(u.x*v.x+u.y*v.y)/(ab*bc);
    near(Math.acos(cos)*180/Math.PI,kind==='cartabon'?30:45);
    const zoom={k:2.7,tx:-350,ty:200},z=P.trianglePoints(t).map(p=>P.toScreen(p,zoom));
    near(distance(z[0],z[1]),ab*zoom.k);
  }
});
test('support puts edges in contact on opposite sides for every edge and mirrored orientation',()=>{
  for(const kind of ['escuadra','cartabon'])for(const flipped of [true,false])for(const guideFlip of [true,false])for(const edge of [0,1,2])for(const guideEdge of [0,1,2]){
    const moving=triangle(kind,{edge,flipped}),guide=triangle(kind==='escuadra'?'cartabon':'escuadra',{flipped:guideFlip,edge:guideEdge,angle:-.54,c:{x:2500,y:2300}});
    const supported=P.supportTriangle(moving,guide),e=P.triangleEdge(supported,supported.support.ownEdge),g=P.triangleEdge(guide),u=subtract(g.b,g.a),v=subtract(e.b,e.a);
    assert.ok(Math.abs(cross(u,v)/(distance(g.a,g.b)*distance(e.a,e.b)))<1e-12);
    assert.ok(Math.abs(cross(u,subtract(e.a,g.a))/distance(g.a,g.b))<1e-8);
    assert.ok(cross(u,subtract(supported.c,g.a))*cross(u,subtract(guide.c,g.a))<0);
    assert.equal(supported.size,moving.size);assert.equal(supported.edge,moving.edge);
  }
});
test('sliding preserves contact and drawing direction and cannot pass beyond the physical support',()=>{
  const guide=triangle('cartabon',{angle:.72,edge:1}),supported=P.supportTriangle(triangle('escuadra',{edge:2}),guide);
  const g=P.triangleEdge(guide),u=subtract(g.b,g.a),span=distance(g.a,g.b),project=p=>((p.x-g.a.x)*u.x+(p.y-g.a.y)*u.y)/span;
  for(const [dx,dy] of [[0,300],[500,-800],[1e6,1e6],[-1e6,-1e6]]){
    const result=P.slideTriangle(supported,dx,dy,guide),e=P.triangleEdge(result,result.support.ownEdge);
    near(result.angle,supported.angle);near(result.size,supported.size);
    assert.ok(Math.abs(cross(u,subtract(result.c,supported.c))/span)<1e-8);
    assert.ok(Math.abs(cross(u,subtract(e.a,g.a))/span)<1e-8);
    assert.ok(Math.min(project(e.a),project(e.b))<span&&Math.max(project(e.a),project(e.b))>0);
  }
});

test('recovering an oversized or off-screen triangle retains its angles and fits all vertices',()=>{
  for(const kind of ['escuadra','cartabon'])for(const angle of [-2.1,0,1.8])for(const k of [.05,3,6]){
    const t=triangle(kind,{size:6000,c:{x:-8000,y:12000},angle,flipped:true}),v={k,tx:-1000,ty:20},rect={left:22,right:298,top:170,bottom:550};
    const fit=P.fitTriangleInView(t,v,rect),points=P.trianglePoints(fit).map(p=>P.toScreen(p,v));
    assert.equal(fit.angle,t.angle);assert.equal(fit.flipped,t.flipped);
    for(const p of points){assert.ok(p.x>=rect.left-1e-7&&p.x<=rect.right+1e-7);assert.ok(p.y>=rect.top-1e-7&&p.y<=rect.bottom+1e-7);}
    near(distance(points[0],points[1])/distance(points[0],points[2]),kind==='cartabon'?Math.sqrt(3):1);
  }
});
