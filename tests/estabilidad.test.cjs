const {test}=require('node:test');
const assert=require('node:assert/strict');
const M=require('../estabilidad/modelo.js');
const near=(a,b,tol=1e-7)=>assert.ok(Math.abs(a-b)<tol,`${a} differs from ${b}`);

test('polygon centroid and clipping reproduce a rectangular tank exactly',()=>{
  const p=[{x:-2,y:0},{x:2,y:0},{x:2,y:3},{x:-2,y:3}];
  const full=M.polygon(p),half=M.polygon(M.clip(p,1.5));
  near(full.area,12);near(full.x,0);near(full.y,1.5);
  near(half.area,6);near(half.x,0);near(half.y,.75);
  assert.equal(M.clip(p,-1).length,0);
});
test('hydrostatic displacement equals water mass across loading, density and heel',()=>{
  for(const cargo of [0,6,12])for(const ballast of [0,8])for(const density of [1,1.025]){
    const q=M.load({cargo,ballast,density});
    for(const heel of [-30,-15,-.01,0,.01,15,30]){
      const b=M.atAngle(q,heel);
      near(M.polygon(b.submerged).area*M.LENGTH*density,q.mass);
      assert.ok(b.submerged.every(p=>p.y<=1e-8));
      assert.ok(Number.isFinite(b.c.x)&&Number.isFinite(b.c.y));
    }
  }
});
test('raising or transferring an existing mass moves G without changing displacement or upright hydrostatics',()=>{
  const a=M.load({cargo:6,height:1,lateral:0}),up=M.load({cargo:6,height:4,lateral:0}),side=M.load({cargo:6,height:1,lateral:1});
  near(up.kg-a.kg,6*3/a.mass);near(side.tg-a.tg,6/a.mass);
  for(const q of [up,side]){near(q.mass,a.mass);near(q.draft,a.draft);near(q.km,a.km);}
  near(M.atAngle(side,0).gz,-side.tg);
});
test('fresh water needs more displaced volume; low ballast changes both mass and G',()=>{
  const salt=M.load(),fresh=M.load({density:1}),ballast=M.load({ballast:6});
  near(salt.mass,fresh.mass);assert.ok(fresh.volume>salt.volume&&fresh.draft>salt.draft);
  assert.ok(ballast.mass>salt.mass&&ballast.kg<salt.kg&&ballast.freeboard<salt.freeboard);
  near(salt.reserve+salt.volume,M.polygon(M.HULL).area*M.LENGTH);
});
test('computed GM equals the derivative of geometric GZ at upright for every teaching preset',()=>{
  for(const [name,preset] of Object.entries(M.PRESETS)){
    const q=M.load(preset()),eps=.0001;
    const slope=(M.atAngle(q,eps).gz-M.atAngle(q,-eps).gz)/(2*eps*Math.PI/180);
    near(slope,q.gm,1e-5);
    const {g,c}=M.atAngle(q,0);near(g.y-c.y,q.kg-q.kb);
    assert.ok(Number.isFinite(q.km),name);
  }
  assert.equal(M.classification(M.load(M.PRESETS.stable()).gm),'stable');
  assert.equal(M.classification(M.load(M.PRESETS.unstable()).gm),'unstable');
  assert.equal(M.classification(M.load(M.PRESETS.neutral()).gm),'neutral');
});
test('signed arms are symmetric and moments use force units, not tonnes as force',()=>{
  const q=M.load(),a=M.atAngle(q,8),b=M.atAngle(q,-8);
  near(a.gz,-b.gz);near(a.c.x,-b.c.x);near(a.moment,q.mass*M.GRAVITY*a.gz);
  assert.ok(a.gz>0);assert.ok(M.atAngle(M.load(M.PRESETS.unstable()),2).gz<0);
  assert.notEqual(a.gz,a.initialGz);
});
test('release dynamics restore the stable hull, find a listed equilibrium and stop the unstable demonstration at its bound',()=>{
  function run(preset){const p=M.PRESETS[preset](),q=M.load(p);let b={angle:p.heel,velocity:0};for(let i=0;i<2400&&!b.stopped;i++)b=M.step(q,b,1/120);return b;}
  assert.ok(Math.abs(run('stable').angle)<1);
  const listed=run('shifted');assert.ok(listed.angle>10&&listed.angle<25);assert.equal(listed.stopped,false);
  const unstable=run('unstable');assert.equal(unstable.stopped,true);assert.equal(unstable.velocity,0);assert.ok(Math.abs(unstable.angle)<=30);
  assert.ok(Math.abs(run('neutral').angle-.5)<.05);
  assert.ok(M.load(M.PRESETS.stiff()).period<M.load(M.PRESETS.tender()).period);
});
test('invalid parameters cannot create nonfinite geometry',()=>{
  assert.throws(()=>M.load({cargo:NaN}),TypeError);assert.throws(()=>M.load({density:0}),RangeError);
  assert.throws(()=>M.atAngle(M.load(),Infinity),RangeError);assert.throws(()=>M.atAngle(M.load(),90),RangeError);
});
