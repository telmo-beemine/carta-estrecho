/* Closed, prismatic teaching hull; tonnes, metres, seconds and kN. */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.Estabilidad=api;})(typeof globalThis!=='undefined'?globalThis:this,function(){
  'use strict';
  const HULL=[{x:-.85,y:0},{x:.85,y:0},{x:1.9,y:1},{x:2.1,y:2.7},{x:-2.1,y:2.7},{x:-1.9,y:1}];
  const LENGTH=9,DEPTH=2.7,BEAM=4.2,GRAVITY=9.80665;
  const DEFAULT={cargo:6,height:1,lateral:0,ballast:0,density:1.025,heel:8};
  const rad=d=>d*Math.PI/180;
  const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
  function polygon(poly){
    let a=0,x=0,y=0;
    for(let i=0;i<poly.length;i++){const p=poly[i],q=poly[(i+1)%poly.length],c=p.x*q.y-q.x*p.y;a+=c;x+=(p.x+q.x)*c;y+=(p.y+q.y)*c;}
    return Math.abs(a)<1e-12?{area:0,x:0,y:0}:{area:Math.abs(a)/2,x:x/(3*a),y:y/(3*a)};
  }
  function clip(poly,level){
    const result=[];
    for(let i=0;i<poly.length;i++){
      const a=poly[i],b=poly[(i+1)%poly.length],ai=a.y<=level,bi=b.y<=level;
      if(ai)result.push({...a});
      if(ai!==bi){const t=(level-a.y)/(b.y-a.y);result.push({x:a.x+t*(b.x-a.x),y:level});}
    }
    return result;
  }
  const rotate=(p,angle)=>{const c=Math.cos(angle),s=Math.sin(angle);return{x:p.x*c+p.y*s,y:-p.x*s+p.y*c};};
  function immerse(poly,area){
    if(!(area>0&&area<polygon(poly).area))throw new RangeError('El desplazamiento supera el volumen estanco del modelo.');
    let lo=Math.min(...poly.map(p=>p.y)),hi=Math.max(...poly.map(p=>p.y));
    for(let i=0;i<42;i++){const mid=(lo+hi)/2;if(polygon(clip(poly,mid)).area<area)lo=mid;else hi=mid;}
    const level=(lo+hi)/2,submerged=clip(poly,level);
    return{level,submerged,centroid:polygon(submerged)};
  }
  function waterWidth(poly,level){
    const xs=[];
    for(let i=0;i<poly.length;i++){const a=poly[i],b=poly[(i+1)%poly.length];if((a.y<=level&&b.y>level)||(b.y<=level&&a.y>level))xs.push(a.x+(level-a.y)*(b.x-a.x)/(b.y-a.y));}
    return Math.max(...xs)-Math.min(...xs);
  }
  function load(input={}){
    const q={...DEFAULT,...input};
    for(const k of ['cargo','height','lateral','ballast','density'])if(!Number.isFinite(q[k]))throw new TypeError('Datos de carga no válidos.');
    if(q.cargo<0||q.cargo>12||q.ballast<0||q.ballast>8||q.height<.2||q.height>5.5||Math.abs(q.lateral)>1.4||q.density<1||q.density>1.03)throw new RangeError('Datos fuera del rango del modelo didáctico.');
    const mass=18+q.cargo+q.ballast,kg=(18*1.65+q.cargo*q.height+q.ballast*.18)/mass,tg=q.cargo*q.lateral/mass;
    const volume=mass/q.density,area=volume/LENGTH,upright=immerse(HULL,area),draft=upright.level;
    const width=waterWidth(HULL,draft),kb=upright.centroid.y,bm=width**3/(12*area),km=kb+bm,gm=km-kg;
    const reserve=polygon(HULL).area*LENGTH-volume;
    return{...q,mass,kg,tg,volume,area,draft,kb,bm,km,gm,reserve,coefficient:reserve/volume,freeboard:DEPTH-draft,kRoll:1.45,
      period:gm>0?2*Math.PI*1.45/Math.sqrt(GRAVITY*gm):null};
  }
  function atAngle(q,degrees){
    if(!Number.isFinite(degrees)||Math.abs(degrees)>40)throw new RangeError('Escora fuera del rango didáctico.');
    const angle=rad(degrees),rotated=HULL.map(p=>rotate(p,angle)),water=immerse(rotated,q.area);
    const shift=water.level,world=p=>{const r=rotate(p,angle);return{x:r.x,y:r.y-shift};};
    const c={x:water.centroid.x,y:water.centroid.y-shift},g=world({x:q.tg,y:q.kg}),m=world({x:0,y:q.km}),k=world({x:0,y:0});
    const gz=c.x-g.x,moment=q.mass*GRAVITY*gz;
    const deck=Math.min(world({x:BEAM/2,y:DEPTH}).y,world({x:-BEAM/2,y:DEPTH}).y);
    return{angle:degrees,shift,c,g,m,k,gz,moment,initialGz:q.gm*Math.sin(angle)-q.tg*Math.cos(angle),deck,deckWet:deck<=0,
      hull:rotated.map(p=>({x:p.x,y:p.y-shift})),submerged:water.submerged.map(p=>({x:p.x,y:p.y-shift}))};
  }
  function classification(gm){return Math.abs(gm)<.005?'neutral':gm>0?'stable':'unstable';}
  function withGM(target){
    const q={...DEFAULT,cargo:8},u=load(q);
    q.height=((u.km-target)*u.mass-18*1.65)/q.cargo;
    return q;
  }
  const PRESETS={
    normal:()=>({...DEFAULT}),afloat:()=>({...DEFAULT,heel:0}),stable:()=>withGM(.8),neutral:()=>({...withGM(0),heel:.5}),unstable:()=>withGM(-.35),
    stiff:()=>withGM(.95),tender:()=>withGM(.12),shifted:()=>({...DEFAULT,lateral:.6,heel:0}),
    high:()=>({...DEFAULT,cargo:8,height:4.8}),ballast:()=>({...DEFAULT,cargo:8,height:4.8,ballast:6})
  };
  function step(q,body,dt){
    const b=atAngle(q,body.angle);
    if(b.deckWet||Math.abs(body.angle)>=30)return{...body,velocity:0,stopped:true,reason:'limit'};
    const acceleration=-GRAVITY*b.gz/(q.kRoll*q.kRoll)-.35*body.velocity;
    const velocity=body.velocity+acceleration*dt,angle=clamp(body.angle+velocity*dt*180/Math.PI,-30,30);
    return{angle,velocity,stopped:false};
  }
  return{HULL,LENGTH,DEPTH,BEAM,GRAVITY,DEFAULT,PRESETS,polygon,clip,rotate,load,atAngle,classification,step};
});
