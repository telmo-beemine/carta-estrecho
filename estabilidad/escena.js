import * as THREE from './vendor/three.module.js';

export function createScene(canvas,labels){
  const M=window.Estabilidad;
  const renderer=new THREE.WebGLRenderer({canvas,antialias:true,alpha:true});
  renderer.setPixelRatio(Math.min(devicePixelRatio||1,2));
  renderer.localClippingEnabled=true;
  renderer.outputColorSpace=THREE.SRGBColorSpace;
  const scene=new THREE.Scene();
  const camera=new THREE.PerspectiveCamera(39,1,.1,120),target=new THREE.Vector3(0,.75,0);
  scene.add(new THREE.HemisphereLight(0xf7fcff,0x5f7a81,2.7));
  const sun=new THREE.DirectionalLight(0xfff4df,3.5);sun.position.set(-4,9,6);scene.add(sun);
  const fill=new THREE.DirectionalLight(0x9bdaf1,1.2);fill.position.set(5,1,-8);scene.add(fill);
  const boat=new THREE.Group();scene.add(boat);
  const shape=new THREE.Shape();M.HULL.forEach((p,i)=>i?shape.lineTo(p.x,p.y):shape.moveTo(p.x,p.y));shape.closePath();
  const hull=new THREE.ExtrudeGeometry(shape,{depth:M.LENGTH,bevelEnabled:false,curveSegments:1});hull.translate(0,0,-M.LENGTH/2);
  const dryMaterial=new THREE.MeshStandardMaterial({color:0x254855,roughness:.55,side:THREE.DoubleSide,transparent:true,opacity:.44,depthWrite:false,clippingPlanes:[new THREE.Plane(new THREE.Vector3(0,1,0),0)]});
  const wetMaterial=new THREE.MeshStandardMaterial({color:0x168ca8,roughness:.45,side:THREE.DoubleSide,transparent:true,opacity:.55,depthWrite:false,clippingPlanes:[new THREE.Plane(new THREE.Vector3(0,-1,0),0)]});
  const dry=new THREE.Mesh(hull,dryMaterial),wet=new THREE.Mesh(hull,wetMaterial);boat.add(dry,wet);
  const edges=new THREE.LineSegments(new THREE.EdgesGeometry(hull),new THREE.LineBasicMaterial({color:0x285665,transparent:true,opacity:.5}));boat.add(edges);
  const mat=(color)=>new THREE.MeshStandardMaterial({color,roughness:.6});
  function box(w,h,d,x,y,z,material){const mesh=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),material);mesh.position.set(x,y,z);boat.add(mesh);return mesh;}
  const deckMat=new THREE.MeshStandardMaterial({color:0xe4e9e7,roughness:.8,transparent:true,opacity:.7});
  box(M.BEAM,.07,M.LENGTH,0,M.DEPTH,0,deckMat);
  const cabinMat=new THREE.MeshStandardMaterial({color:0xfaf8f0,roughness:.7,transparent:true,opacity:.8});
  box(2.25,.92,2.2,0,3.2,-2.2,cabinMat);
  box(2.45,.12,2.45,0,3.71,-2.2,mat(0xfafaf6));
  const glass=mat(0x426c7b);box(2.02,.35,.03,0,3.36,-1.085,glass);
  box(.03,.35,1.72,-1.13,3.36,-2.1,glass);box(.03,.35,1.72,1.13,3.36,-2.1,glass);
  box(.07,1.1,.07,0,4.24,-2.7,mat(0x60777d));box(.48,.055,.055,0,4.53,-2.7,mat(0x60777d));
  const rails=new THREE.Group();boat.add(rails);
  const railMaterial=new THREE.LineBasicMaterial({color:0x748f96,transparent:true,opacity:.55});
  for(const x of [-1.94,1.94]){
    const top=[];
    for(let z=-4.2;z<=4.21;z+=1.2){const g=new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(x,2.73,z),new THREE.Vector3(x,3.08,z)]);rails.add(new THREE.Line(g,railMaterial));top.push(new THREE.Vector3(x,3.08,z));}
    rails.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(top),railMaterial));
  }
  const cargo=box(.9,.36,.9,0,1,0,mat(0xe3a444));
  const cargoEdges=new THREE.LineSegments(new THREE.EdgesGeometry(cargo.geometry),new THREE.LineBasicMaterial({color:0x9e6b1d}));cargo.add(cargoEdges);
  cargo.material.transparent=true;cargo.material.depthTest=false;cargo.renderOrder=15;cargoEdges.material.transparent=true;cargoEdges.material.depthTest=false;cargoEdges.renderOrder=16;
  const ballast=new THREE.Group();boat.add(ballast);
  for(const z of [-1.5,-.5,.5,1.5]){const b=new THREE.Mesh(new THREE.BoxGeometry(1.5,.23,.72),mat(0x526c86));b.position.set(0,.2,z);ballast.add(b);}
  const water=new THREE.Mesh(new THREE.PlaneGeometry(28,28),new THREE.MeshStandardMaterial({color:0x7bc2d0,transparent:true,opacity:.28,roughness:.5,side:THREE.DoubleSide,depthWrite:false}));water.rotation.x=-Math.PI/2;water.position.y=.003;scene.add(water);
  const grid=new THREE.GridHelper(28,28,0xa2c1ca,0xb1cbd2);grid.position.y=.015;grid.material.transparent=true;grid.material.opacity=.28;grid.material.depthWrite=false;scene.add(grid);
  const points={},colors={g:0xd14778,c:0x067caa,m:0xb57a0c,k:0x697a84};
  for(const [name,color] of Object.entries(colors)){
    const p=new THREE.Mesh(new THREE.SphereGeometry(.1,18,12),new THREE.MeshBasicMaterial({color,depthTest:false}));p.renderOrder=20;scene.add(p);points[name]=p;
  }
  const weight=new THREE.ArrowHelper(new THREE.Vector3(0,-1,0),new THREE.Vector3(),2,colors.g,.25,.14);
  const buoyancy=new THREE.ArrowHelper(new THREE.Vector3(0,1,0),new THREE.Vector3(),2,colors.c,.25,.14);
  [weight,buoyancy].forEach(a=>{a.renderOrder=19;[a.line,a.cone].forEach(o=>{o.material.depthTest=false;o.material.transparent=true;o.material.opacity=.8;o.renderOrder=19;});scene.add(a);});
  function dynamicLine(color,dashed=false){
    const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(6),3));
    const m=dashed?new THREE.LineDashedMaterial({color,dashSize:.12,gapSize:.1,transparent:true,opacity:.6,depthTest:false}):new THREE.LineBasicMaterial({color,depthTest:false,transparent:true,opacity:.85});
    const l=new THREE.Line(g,m);l.renderOrder=18;scene.add(l);return l;
  }
  const buoyLine=dynamicLine(colors.c,true),centerLine=dynamicLine(0x738f99,true),gzLine=dynamicLine(0x966b32);
  function lineTo(line,a,b){const p=line.geometry.attributes.position;p.setXYZ(0,a.x,a.y,0);p.setXYZ(1,b.x,b.y,0);p.needsUpdate=true;if(line.isLine&&line.material.isLineDashedMaterial)line.computeLineDistances();}
  let yaw=.55,polar=1.14,radius=18,dirty=true,drag=null,lastWidth=0,lastHeight=0;
  const pointers=new Map();let pinch=null;
  function positionCamera(){camera.position.set(target.x+radius*Math.sin(polar)*Math.sin(yaw),target.y+radius*Math.cos(polar),target.z+radius*Math.sin(polar)*Math.cos(yaw));camera.lookAt(target);dirty=true;}
  function resize(){const r=canvas.getBoundingClientRect();if(r.width===lastWidth&&r.height===lastHeight)return;lastWidth=r.width;lastHeight=r.height;renderer.setSize(r.width,r.height,false);camera.aspect=r.width/Math.max(1,r.height);camera.updateProjectionMatrix();dirty=true;}
  canvas.addEventListener('pointerdown',e=>{canvas.setPointerCapture(e.pointerId);pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});if(pointers.size===1)drag={x:e.clientX,y:e.clientY};if(pointers.size===2){const [a,b]=[...pointers.values()];pinch=Math.hypot(a.x-b.x,a.y-b.y);drag=null;}});
  canvas.addEventListener('pointermove',e=>{
    if(!pointers.has(e.pointerId))return;
    pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});
    if(pointers.size===2&&pinch){const [a,b]=[...pointers.values()],d=Math.hypot(a.x-b.x,a.y-b.y);radius=Math.max(10,Math.min(29,radius*pinch/Math.max(1,d)));pinch=d;positionCamera();return;}
    if(drag){yaw-=(e.clientX-drag.x)*.007;polar=Math.max(.25,Math.min(1.6,polar+(e.clientY-drag.y)*.005));drag={x:e.clientX,y:e.clientY};positionCamera();}
  });
  function up(e){pointers.delete(e.pointerId);drag=null;pinch=null;if(pointers.size===1){const [p]=[...pointers.values()];drag=p;}}
  canvas.addEventListener('pointerup',up);canvas.addEventListener('pointercancel',up);canvas.addEventListener('lostpointercapture',up);
  canvas.addEventListener('wheel',e=>{e.preventDefault();radius=Math.max(10,Math.min(29,radius*Math.exp(e.deltaY*.001)));positionCamera();},{passive:false});
  canvas.addEventListener('keydown',e=>{const k=e.key;if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','+','-','='].includes(k))return;e.preventDefault();if(k==='ArrowLeft')yaw-=.1;if(k==='ArrowRight')yaw+=.1;if(k==='ArrowUp')polar=Math.max(.25,polar-.08);if(k==='ArrowDown')polar=Math.min(1.6,polar+.08);if(k==='+'||k==='=')radius=Math.max(10,radius/1.15);if(k==='-')radius=Math.min(29,radius*1.15);positionCamera();});
  const projected=new THREE.Vector3();
  function draw(){
    resize();if(!dirty)return;dirty=false;
    renderer.render(scene,camera);
    for(const [key,mesh] of Object.entries(points)){
      projected.copy(mesh.position).project(camera);const el=labels.querySelector(`[data-label="${key}"]`);
      el.style.left=(projected.x*.5+.5)*lastWidth+(key==='g'?-18:key==='c'?18:0)+'px';
      el.style.top=(-projected.y*.5+.5)*lastHeight+(key==='m'?-16:key==='k'?20:0)+'px';el.hidden=projected.z>1;
    }
  }
  new ResizeObserver(()=>{resize();draw();}).observe(canvas);
  positionCamera();
  return{
    update(q,b){
      boat.rotation.z=-b.angle*Math.PI/180;boat.position.y=-b.shift;
      cargo.position.set(q.lateral,q.height,0);cargo.visible=q.cargo>0;cargo.scale.setScalar(.75+q.cargo*.035);
      ballast.visible=q.ballast>0;ballast.scale.y=.45+q.ballast*.08;
      for(const key of Object.keys(points))points[key].position.set(b[key].x,b[key].y,0);
      const forceLength=1.2+q.mass*.035;weight.position.copy(points.g.position);weight.setLength(forceLength,.22,.13);buoyancy.position.copy(points.c.position);buoyancy.setLength(forceLength,.22,.13);
      lineTo(buoyLine,b.c,{x:b.c.x,y:4.5});const top=M.rotate({x:0,y:5},b.angle*Math.PI/180);lineTo(centerLine,b.k,{x:top.x,y:top.y-b.shift});lineTo(gzLine,b.g,{x:b.c.x,y:b.g.y});
      dirty=true;draw();
    },
    setTransparent(value){dryMaterial.opacity=value?.44:1;wetMaterial.opacity=value?.55:1;dryMaterial.depthWrite=!value;wetMaterial.depthWrite=!value;deckMat.opacity=value?.7:1;cabinMat.opacity=value?.8:1;cargo.material.depthTest=!value;cargoEdges.material.depthTest=!value;cargo.renderOrder=value?15:0;cargoEdges.renderOrder=value?16:0;dirty=true;draw();},
    setView(view){if(view==='front'){yaw=0;polar=Math.PI/2;radius=18;}else if(view==='side'){yaw=Math.PI/2;polar=1.37;radius=19;}else{yaw=.55;polar=1.14;radius=18;}positionCamera();draw();},
    draw
  };
}
