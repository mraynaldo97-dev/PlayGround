import * as THREE from 'three';
import * as CANNON from 'cannon-es';

const $ = (s) => document.querySelector(s);
const canvas = $('#game-canvas');
const scene = new THREE.Scene();
scene.background = new THREE.Color('#10252b');
scene.fog = new THREE.FogExp2('#10252b', 0.016);
const camera = new THREE.PerspectiveCamera(54, innerWidth / innerHeight, .1, 420);
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false });
renderer.setPixelRatio(Math.min(devicePixelRatio, 1.8));
renderer.setSize(innerWidth, innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.08;
renderer.outputColorSpace = THREE.SRGBColorSpace;
scene.add(new THREE.HemisphereLight(0xb9e8e4, 0x202c2c, 1.35));
const sun = new THREE.DirectionalLight(0xffedc4, 3.1);
sun.position.set(-12, 24, -4); sun.castShadow = true;
sun.shadow.mapSize.set(1024, 1024); sun.shadow.camera.left = -35; sun.shadow.camera.right = 35; sun.shadow.camera.top = 35; sun.shadow.camera.bottom = -35;
scene.add(sun);
const fill = new THREE.PointLight(0x56e6d4, 18, 38); fill.position.set(6, 8, 8); scene.add(fill);
const clock = new THREE.Clock();
let world = null, runGroup = null, previewGroup = null, vehicle = null, rag = null, harness = null;
let pickups = [], obstacles = [], vehicleParts = [], ragLinks = [], ragVisuals = [], ragConstraints = [], ragJointDefs = [], debris = [];
let selectedLevel = 0, selectedVehicle = 0, selectedPose = 0, boostCount = 2, score = 0, runState = 'menu', distance = 0, runStartZ = 4, crashScore = 0, lastScoreAt = 0, cameraTarget = new THREE.Vector3(0, 1.1, 5);
let keyState = {}, touchState = {}, freeFlight = false, chargingPush = false, pushCharge = 0, boostTimer = 0, activeLevel = null, speed = 0, muted = false, bannerTimer = 0, toastTimer = 0, lastTime = 0;
const RUN_LENGTH = 238;
const levels = [
  { name: 'NEON DISTRICT', label: '01', sky: '#10252b', ground: '#243a3b', road: '#17292d', accent: '#d8ff39', secondary: '#ff6542', fog: '#10252b', obstacles: [[22,'ramp'],[38,'barrier'],[53,'cars'],[71,'ramp'],[91,'hammer'],[111,'barrier'],[129,'cars'],[149,'ramp'],[170,'hammer'],[189,'barrier'],[208,'ramp'],[222,'cars']], backdrop: 'city' },
  { name: 'REDROCK RALLY', label: '02', sky: '#38241c', ground: '#634537', road: '#382a26', accent: '#ffb14d', secondary: '#ff6542', fog: '#38241c', obstacles: [[22,'ramp'],[40,'crusher'],[58,'barrier'],[77,'ramp'],[97,'crusher'],[117,'cars'],[137,'ramp'],[157,'barrier'],[178,'crusher'],[198,'ramp'],[218,'cars']], backdrop: 'canyon' },
  { name: 'FROSTBITE LAB', label: '03', sky: '#122b3d', ground: '#577c84', road: '#1e3946', accent: '#77f4ff', secondary: '#dc6aff', fog: '#122b3d', obstacles: [[22,'ramp'],[39,'laser'],[57,'barrier'],[76,'ramp'],[96,'laser'],[116,'cars'],[136,'ramp'],[155,'laser'],[176,'barrier'],[196,'ramp'],[217,'cars']], backdrop: 'ice' }
];
const vehicles = [
  { name: 'THE BRUISER', color: '#cf573f', base: 7.5, max: 13, boost: 13, mass: 220 },
  { name: 'THE ZIPPER', color: '#5edacc', base: 9, max: 16, boost: 16, mass: 145 },
  { name: 'THE MONSTER', color: '#a4d136', base: 6.4, max: 11, boost: 11, mass: 340 }
];
const ragPoseNames = ['LAUNCH', 'TUCK', 'STAR'];
const mat = (color, roughness=.65, metalness=.05, emissive=0x000000) => new THREE.MeshStandardMaterial({ color, roughness, metalness, emissive, emissiveIntensity: emissive ? .8 : 0 });
const addBoxMesh = (parent, name, size, material, pos, rotation = null) => {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(...size), material); mesh.name = name; mesh.position.set(...pos); if (rotation) mesh.rotation.set(...rotation); mesh.castShadow = true; mesh.receiveShadow = true; parent.add(mesh); return mesh;
};
function clearGroup(group) {
  if (!group) return;
  group.traverse(o => { if (o.geometry) o.geometry.dispose(); if (o.material && !Array.isArray(o.material)) o.material.dispose(); });
  scene.remove(group);
}
function buildEnvironment(level, isPreview=false) {
  const group = new THREE.Group(); group.name = 'environment'; scene.add(group);
  const roadMat = mat(level.road, .85), sideMat = mat(level.ground, .95), stripeMat = mat(level.accent, .4, .1, new THREE.Color(level.accent).multiplyScalar(.16));
  const length = isPreview ? 170 : RUN_LENGTH + 38;
  addBoxMesh(group, 'track', [16, .7, length], roadMat, [0, -.38, isPreview ? 25 : length/2 - 4]);
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(460, 460), sideMat); ground.rotation.x = -Math.PI/2; ground.position.set(0, -.76, isPreview ? 30 : length/2); ground.receiveShadow = true; group.add(ground);
  const tileLength = 12;
  for (let z=2; z<length; z+=tileLength) {
    addBoxMesh(group, 'road-dash', [.11,.035,3.8], stripeMat, [0,.003,z]);
  }
  for (const x of [-7.8,7.8]) {
    addBoxMesh(group, 'track-edge', [.18,.24,length], mat('#607474',.5,.22), [x,-.12,isPreview?25:length/2-4]);
    const rail = addBoxMesh(group, 'neon-rail', [.09,.08,length], stripeMat, [x,.08,isPreview?25:length/2-4]);
  }
  // Repeated roadside markers and distant silhouettes give the course a strong sense of speed.
  for (let z=4; z<length; z+=12) for (const side of [-1,1]) {
    const pole = addBoxMesh(group, 'marker', [.12,1.2,.12], mat(level.accent,.35,.1), [side*8.15,.42,z]);
    const cap = new THREE.Mesh(new THREE.BoxGeometry(.4,.1,.4), stripeMat); cap.position.set(side*8.15,1.03,z); group.add(cap);
  }
  const randomSeed = level.label.charCodeAt(1)*117 + (isPreview?23:0);
  let seed = randomSeed; const rnd=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296;};
  for (let z=0; z<length; z+=8) for (const side of [-1,1]) {
    const h = 2.5 + rnd()*8, w=2+rnd()*3, x=side*(15+rnd()*12);
    if (level.backdrop==='city') {
      const building = addBoxMesh(group,'city-block',[w,h,4+rnd()*4],mat(rnd()>.5?'#304447':'#3e4c4a',.9),[x,h/2-.4,z]);
      for(let y=.8;y<h-.5;y+=1.3) { const windowMesh=new THREE.Mesh(new THREE.BoxGeometry(.07,.38,.34),mat(level.accent,.28,.1,new THREE.Color(level.accent).multiplyScalar(.22))); windowMesh.position.set(x-side*(w/2+.02),y,z+1.5); group.add(windowMesh); }
    } else {
      const rock = new THREE.Mesh(new THREE.DodecahedronGeometry(w*.75,0),mat(level.backdrop==='ice'?'#78969a':'#9a6548',.97)); rock.position.set(x,h*.2,z); rock.scale.set(1,h/w,1.4); rock.castShadow=true; group.add(rock);
    }
  }
  if (level.backdrop==='ice') {
    for(let i=0;i<18;i++) { const crystal=new THREE.Mesh(new THREE.ConeGeometry(.65+rnd()*.8,2+rnd()*5,5),mat('#74cbd1',.3,.12)); crystal.position.set((rnd()>.5?1:-1)*(10+rnd()*16),1.2+rnd()*2,rnd()*length); crystal.castShadow=true; group.add(crystal); }
  }
  return group;
}
function setupPhysics(level) {
  world = new CANNON.World({ gravity: new CANNON.Vec3(0,-9.82,0), allowSleep: false });
  world.broadphase = new CANNON.SAPBroadphase(world);
  world.solver.iterations = 12; world.solver.tolerance = .001;
  const groundMaterial = new CANNON.Material('ground'), bodyMaterial = new CANNON.Material('body');
  world.defaultContactMaterial.friction = .62; world.defaultContactMaterial.restitution = .12;
  world.addContactMaterial(new CANNON.ContactMaterial(groundMaterial, bodyMaterial, { friction:.62, restitution:.18 }));
  const groundBody=new CANNON.Body({mass:0,material:groundMaterial}); groundBody.addShape(new CANNON.Box(new CANNON.Vec3(8,.35,(RUN_LENGTH+38)/2))); groundBody.position.set(0,-.38,(RUN_LENGTH+38)/2-4); world.addBody(groundBody);
  const railMaterial = new CANNON.Material('rail');
  for(const x of [-7.8,7.8]) { const rail=new CANNON.Body({mass:0,material:railMaterial});rail.addShape(new CANNON.Box(new CANNON.Vec3(.1,.24,(RUN_LENGTH+38)/2)));rail.position.set(x,-.12,(RUN_LENGTH+38)/2-4);world.addBody(rail); }
}
function addStaticObstacle(x,y,z,sx,sy,sz,color,rotationX=0, type='box') {
  const body = new CANNON.Body({ mass:0, material: new CANNON.Material('obstacle'), shape:undefined });
  if (type==='sphere') body.addShape(new CANNON.Sphere(sx)); else body.addShape(new CANNON.Box(new CANNON.Vec3(sx/2,sy/2,sz/2)));
  body.position.set(x,y,z); if(rotationX) body.quaternion.setFromEuler(rotationX,0,0); world.addBody(body);
  let mesh;
  if(type==='sphere'){mesh=new THREE.Mesh(new THREE.SphereGeometry(sx,20,16),mat(color,.42,.18));}
  else mesh=new THREE.Mesh(new THREE.BoxGeometry(sx,sy,sz),mat(color,.56,.14));
  mesh.position.set(x,y,z); mesh.quaternion.set(body.quaternion.x,body.quaternion.y,body.quaternion.z,body.quaternion.w); mesh.castShadow=true;mesh.receiveShadow=true;runGroup.add(mesh);obstacles.push({body,mesh});return body;
}
function buildObstacle(z, kind, level) {
  const accent=level.accent;
  if(kind==='ramp') {
    const angle=-.23, length=8.5, height=1.6, y=.45;
    addStaticObstacle(0,y+height*.48,z,length,height,4,level.backdrop==='ice'?'#739ba1':level.backdrop==='canyon'?'#b87944':'#849995',angle);
    const trim=addBoxMesh(runGroup,'ramp-edge',[.12,.15,4],mat(accent,.3,.1,new THREE.Color(accent).multiplyScalar(.2)),[0,0,0]);
    trim.position.set(0,1.22,z+.8);trim.rotation.x=angle;
    for(const x of [-2.4,2.4]) addStaticObstacle(x,.42,z+5.9,.28,.84,.35,accent);
  } else if(kind==='barrier') {
    const x=(Math.floor(z/7)%2===0)?-2.7:2.7;
    addStaticObstacle(x,1.05,z,1.35,2.1,1.5,level.secondary);
    addStaticObstacle(-x*.3,.43,z+3.4,2.6,.86,1.1,'#e1d7b8');
    for(let i=0;i<5;i++) addBoxMesh(runGroup,'hazard-stripe',[.28,.9,.03],mat('#19282b'),[x-0.55+i*.28,1.05,z-.77]);
  } else if(kind==='cars') {
    for(const x of [-2.55,2.55]) {
      addStaticObstacle(x,.72,z,2.1,1.05,3.4,x<0?'#687c79':'#dd694b');
      addStaticObstacle(x,.94,z+1.05,1.45,.65,1.12,x<0?'#203f42':'#372a2b');
      for(const wx of [-.9,.9]) for(const wz of [-1,1]) addStaticObstacle(x+wx,.28,z+wz,.48,.48,.35,'#171c1d',0,'sphere');
    }
  } else if(kind==='hammer' || kind==='crusher') {
    const x=kind==='hammer' ? (Math.floor(z/10)%2?2.7:-2.7) : 0;
    addStaticObstacle(x,2.5,z,1.15,.55,1.25,accent);
    addStaticObstacle(x,1.48,z,1.25,1.15,1.35,level.secondary);
    addStaticObstacle(x,.82,z,1.45,.25,1.5,'#2a3030');
    for(let i=0;i<4;i++)addStaticObstacle(x-.5+i*.33,.56,z,.14,.42,.15,level.secondary);
    if(kind==='crusher') addStaticObstacle(x,3.8,z,.2,2.2,.2,'#ced4c2');
  } else if(kind==='laser') {
    const x=(Math.floor(z/8)%2?1.4:-1.4);
    addStaticObstacle(x,.1,z,10,.1,.16,level.secondary);
    for(const side of [-1,1]) { addStaticObstacle(side*5,.9,z,.4,1.8,.5,accent); const glow=new THREE.Mesh(new THREE.SphereGeometry(.26,14,12),mat(level.secondary,.3,.1,new THREE.Color(level.secondary).multiplyScalar(.5)));glow.position.set(side*5,1.9,z);runGroup.add(glow); }
  }
}
function buildCourse(level) {
  const sequence=level.obstacles;
  sequence.forEach(([z,kind])=>buildObstacle(z,kind,level));
  for(let z=14;z<RUN_LENGTH-10;z+=19) {
    const x = ((Math.floor(z/19)%3)-1)*2.35;
    const glow = new THREE.Group(); glow.position.set(x,.95,z); runGroup.add(glow);
    const crystal=new THREE.Mesh(new THREE.OctahedronGeometry(.42,0),mat(level.accent,.22,.22,new THREE.Color(level.accent).multiplyScalar(.34))); crystal.rotation.z=.24;glow.add(crystal);
    const halo=new THREE.Mesh(new THREE.TorusGeometry(.61,.035,8,24),mat(level.accent,.28,.12,new THREE.Color(level.accent).multiplyScalar(.3)));halo.rotation.x=Math.PI/2;glow.add(halo);
    pickups.push({group:glow,z,x,got:false,phase:z});
  }
  const gateMat=mat(level.accent,.34,.15,new THREE.Color(level.accent).multiplyScalar(.22));
  for(const x of [-5.8,5.8]) addBoxMesh(runGroup,'finish-post',[.35,5,.35],gateMat,[x,2.5,RUN_LENGTH]);
  addBoxMesh(runGroup,'finish-top',[12,.35,.35],gateMat,[0,4.9,RUN_LENGTH]);
  for(let x=-5;x<=5;x+=1.1)addBoxMesh(runGroup,'finish-flag',[1.1,.72,.08],mat(((x+5)%2<1)?'#e5e8dc':'#172327'),[x,4.25,RUN_LENGTH]);
  const checkpointMat=mat(level.accent,.3,.15,new THREE.Color(level.accent).multiplyScalar(.25));
  for(const z of [80,160]) {for(const x of [-6.9,6.9]){const p=new THREE.Mesh(new THREE.TorusGeometry(2.2,.06,8,32),checkpointMat);p.position.set(x,2.8,z);p.rotation.y=Math.PI/2;runGroup.add(p);}}
}
function createVehicle(level, vehicleIndex, position) {
  const spec=vehicles[vehicleIndex], chassisMaterial=mat(spec.color,.35,.32), dark=mat('#20292b',.5,.24), glass=mat('#294a50',.2,.34), trim=mat(level.accent,.28,.2,new THREE.Color(level.accent).multiplyScalar(.18));
  const body=new CANNON.Body({mass:spec.mass,linearDamping:.12,angularDamping:.48,material:new CANNON.Material('vehicle')});
  const size=vehicleIndex===1 ? new CANNON.Vec3(.64,.42,1.12):vehicleIndex===2?new CANNON.Vec3(1.05,.68,1.42):new CANNON.Vec3(.88,.52,1.25);
  // A low, narrow collision deck leaves the open seat volume empty for the rider.
  body.addShape(new CANNON.Box(new CANNON.Vec3(size.x,.18,size.z)),new CANNON.Vec3(0,-.2,0));body.position.set(...position);body.collisionFilterGroup=1;body.collisionFilterMask=3;body.allowSleep=false;world.addBody(body);
  const group=new THREE.Group();runGroup.add(group);vehicleParts=[];
  const width=vehicleIndex===1?1.15:vehicleIndex===2?2.18:1.82, height=vehicleIndex===2?.75:.56, length=vehicleIndex===1?2.25:2.72;
  vehicleParts.push(addBoxMesh(group,'open-stunt-chassis',[width,height*.66,length],chassisMaterial,[0,-height*.14,0]));
  vehicleParts.push(addBoxMesh(group,'short-hood',[width*.84,.16,length*.28],chassisMaterial,[0,height*.24,length*.3]));
  // Open launch seat and low back pad leave the rider visible instead of enclosing them in a cabin.
  vehicleParts.push(addBoxMesh(group,'seat-cushion',[width*.48,.12,.58],dark,[0,height*.48,-length*.2]));
  vehicleParts.push(addBoxMesh(group,'seat-back',[width*.44,.48,.12],glass,[0,height*.86,-length*.39],[-.12,0,0]));
  vehicleParts.push(addBoxMesh(group,'bumper',[width*1.04,.15,.22],dark,[0,-height*.35,length*.48]));
  vehicleParts.push(addBoxMesh(group,'front-trim',[width*.78,.09,.05],trim,[0,height*.16,length*.51]));
  const wheels=[];const tireGeo=new THREE.CylinderGeometry(vehicleIndex===2?.47:.36,vehicleIndex===2?.47:.36,.27,20);const rimGeo=new THREE.CylinderGeometry(vehicleIndex===2?.22:.18,vehicleIndex===2?.22:.18,.285,16);
  for(const x of [-width*.48,width*.48])for(const z of [-length*.34,length*.34]){
    const tire=new THREE.Mesh(tireGeo,dark);tire.rotation.z=Math.PI/2;tire.position.set(x,-height*.4,z);tire.castShadow=true;group.add(tire);
    const rim=new THREE.Mesh(rimGeo,trim);rim.rotation.z=Math.PI/2;rim.position.set(x*1.02,-height*.4,z);group.add(rim);wheels.push(tire,rim);
  }
  if(vehicleIndex===2){
    for(const x of [-.75,.75]) {const bar=new THREE.Mesh(new THREE.CylinderGeometry(.07,.07,1.35,10),dark);bar.rotation.z=Math.PI/2;bar.position.set(x,height*.9,-.08);group.add(bar);}
  } else {
    for(const x of [-width*.31,width*.31]){const lamp=new THREE.Mesh(new THREE.BoxGeometry(.27,.14,.04),mat('#fff1aa',.22,.02,0xffd982));lamp.position.set(x,height*.2,length*.52);group.add(lamp);}
  }
  group.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true;}});
  return {body,group,spec,vehicleIndex,wheels};
}
function posePoint(name,x,y,z,poseIndex) {
  const sign=name.endsWith('L')?-1:1;
  if(poseIndex===1){
    if(name.startsWith('elbow'))return [sign*.24,.91,-.04];
    if(name.startsWith('hand'))return [sign*.12,.78,.04];
    if(name.startsWith('knee'))return [sign*.2,.55,.15];
    if(name.startsWith('foot'))return [sign*.18,.36,.45];
  }
  if(poseIndex===2){
    if(name.startsWith('elbow'))return [sign*.72,1.23,-.3];
    if(name.startsWith('hand'))return [sign*.98,1.35,-.18];
    if(name.startsWith('shoulder'))return [sign*.34,1.08,-.34];
    if(name.startsWith('knee'))return [sign*.4,.28,.28];
    if(name.startsWith('foot'))return [sign*.6,.14,.86];
  }
  return [x,y,z];
}
function rebuildRagJoints(bodies) {
  for(const constraint of ragConstraints)world.removeConstraint(constraint);
  ragConstraints=[];
  for(const [a,b] of ragJointDefs){
    const A=bodies[a],B=bodies[b],p=new CANNON.Vec3((A.position.x+B.position.x)/2,(A.position.y+B.position.y)/2,(A.position.z+B.position.z)/2);
    const joint=new CANNON.PointToPointConstraint(A,A.pointToLocalFrame(p),B,B.pointToLocalFrame(p),1e5);
    world.addConstraint(joint);ragConstraints.push(joint);
  }
}
function attachHarness(bodies) {
  if(harness)for(const constraint of harness)world.removeConstraint(constraint);
  harness=[];
  for(const name of ['pelvis','chest']){
    const riderBody=bodies[name],anchor=riderBody.position.clone();
    const seatConstraint=new CANNON.PointToPointConstraint(vehicle.body,vehicle.body.pointToLocalFrame(anchor),riderBody,riderBody.pointToLocalFrame(anchor),1e5);
    world.addConstraint(seatConstraint);harness.push(seatConstraint);
  }
}
function createRagdoll(level) {
  const baseZ=vehicle.body.position.z, baseX=vehicle.body.position.x;
  const clothing=mat('#e5dfc8',.66), suit=mat(level.secondary,.56,.05), helmet=mat(level.accent,.26,.18,new THREE.Color(level.accent).multiplyScalar(.12)), shoe=mat('#20292b',.6);
  // A deliberately upright, bent-knee launch-seat pose. The rider is not trapped
  // inside the ride: the low open chassis stays below the pelvis and the feet clear its nose.
  const spec=[
    ['pelvis',0,.48,-.34,.24,'box'],['chest',0,.96,-.34,.29,'box'],['head',0,1.45,-.34,.2,'sphere'],
    ['shoulderL',-.31,1.01,-.34,.16,'sphere'],['elbowL',-.48,.78,-.03,.13,'sphere'],['handL',-.55,.56,.24,.12,'sphere'],
    ['shoulderR',.31,1.01,-.34,.16,'sphere'],['elbowR',.48,.78,-.03,.13,'sphere'],['handR',.55,.56,.24,.12,'sphere'],
    ['hipL',-.16,.38,-.27,.17,'sphere'],['kneeL',-.21,.48,.38,.14,'sphere'],['footL',-.21,.2,1.05,.14,'sphere'],
    ['hipR',.16,.38,-.27,.17,'sphere'],['kneeR',.21,.48,.38,.14,'sphere'],['footR',.21,.2,1.05,.14,'sphere']
  ];
  const bodies={}, meshes={};
  for(const [name,rawX,rawY,rawZ,r,shape] of spec){
    const [x,y,z]=posePoint(name,rawX,rawY,rawZ,selectedPose);
    const mass=name==='head'?7:name==='chest'?14:name==='pelvis'?12:4.2;
    const body=new CANNON.Body({mass,linearDamping:.08,angularDamping:.3,material:new CANNON.Material('ragdoll')});
    if(shape==='box')body.addShape(new CANNON.Box(name==='chest'?new CANNON.Vec3(.28,.28,.17):new CANNON.Vec3(.22,.16,.17)));
    else body.addShape(new CANNON.Sphere(r));
    body.position.set(baseX+x, vehicle.body.position.y+y, baseZ+z);
    // Keep the rider out of the chassis collision volume; only the rider meets the course.
    body.collisionFilterGroup=2;body.collisionFilterMask=1;body.allowSleep=false;world.addBody(body);bodies[name]=body;
    const geom=shape==='box'?new THREE.BoxGeometry(name==='chest'?.52:.4,name==='chest'?.55:.31,.33):new THREE.SphereGeometry(r,16,12);
    let material=name==='head'?helmet:(name==='pelvis'||name.includes('hip')||name.includes('knee')||name.includes('foot'))?suit:clothing;
    const mesh=new THREE.Mesh(geom,material);mesh.castShadow=true;mesh.receiveShadow=true;runGroup.add(mesh);meshes[name]=mesh;ragVisuals.push({body,mesh,name});
  }
  const linkDefs=[['pelvis','chest','torso',suit,.3],['chest','head','neck',clothing,.16],['chest','shoulderL','upperArmL',clothing,.16],['shoulderL','elbowL','forearmL',clothing,.12],['elbowL','handL','handL',clothing,.11],['chest','shoulderR','upperArmR',clothing,.16],['shoulderR','elbowR','forearmR',clothing,.12],['elbowR','handR','handR',clothing,.11],['pelvis','hipL','hipJointL',suit,.15],['hipL','kneeL','thighL',suit,.18],['kneeL','footL','shinL',clothing,.14],['pelvis','hipR','hipJointR',suit,.15],['hipR','kneeR','thighR',suit,.18],['kneeR','footR','shinR',clothing,.14]];
  const joints=[['pelvis','chest'],['chest','head'],['chest','shoulderL'],['shoulderL','elbowL'],['elbowL','handL'],['chest','shoulderR'],['shoulderR','elbowR'],['elbowR','handR'],['pelvis','hipL'],['hipL','kneeL'],['kneeL','footL'],['pelvis','hipR'],['hipR','kneeR'],['kneeR','footR']];
  for(const [a,b] of joints){const A=bodies[a],B=bodies[b];const p=new CANNON.Vec3((A.position.x+B.position.x)/2,(A.position.y+B.position.y)/2,(A.position.z+B.position.z)/2);const localA=A.pointToLocalFrame(p),localB=B.pointToLocalFrame(p);world.addConstraint(new CANNON.PointToPointConstraint(A,localA,B,localB,1e5));}
  for(const [a,b,name,material,radius] of linkDefs){const mesh=new THREE.Mesh(new THREE.CylinderGeometry(radius,radius,1,10),material);mesh.castShadow=true;runGroup.add(mesh);ragLinks.push({a:bodies[a],b:bodies[b],mesh});}
  // Two seat anchors keep the torso from sinking through the open ride while seated.
  // Eject removes both in one step so the full articulated body becomes free-flight.
  harness=[];
  for(const name of ['pelvis','chest']){
    const riderBody=bodies[name], anchor=riderBody.position.clone();
    const localVehicle=vehicle.body.pointToLocalFrame(anchor),localRider=riderBody.pointToLocalFrame(anchor);
    const seatConstraint=new CANNON.PointToPointConstraint(vehicle.body,localVehicle,riderBody,localRider,1e5);
    world.addConstraint(seatConstraint);harness.push(seatConstraint);
  }
  return {bodies,meshes};
}
function setViewMode(mode) {
  $('#start-screen').classList.toggle('hidden',mode!=='menu');
  $('#hud').classList.toggle('hidden',mode==='menu');
  $('#pause-screen').classList.toggle('hidden',mode!=='paused');
  $('#finish-screen').classList.toggle('hidden',mode!=='finished');
  $('#touch-controls').classList.toggle('hidden',mode!=='playing');
}
function chooseLevel(index) {
  selectedLevel=index;document.querySelectorAll('.level-option').forEach(b=>b.classList.toggle('selected',Number(b.dataset.level)===index));
  $('#top-level').textContent=`LEVEL 0${index+1}`;$('#banner-text').textContent=levels[index].name;
  scene.background.set(levels[index].sky);scene.fog.color.set(levels[index].fog);
}
function showToast(text) {const el=$('#toast');el.textContent=text;el.classList.add('show');toastTimer=1.35;}
function showBanner(text) {$('#banner-text').textContent=text;$('#level-banner').classList.add('show');bannerTimer=2.2;}
function startRun() {
  if(runGroup)clearGroup(runGroup); if(previewGroup)clearGroup(previewGroup);
  ragLinks=[];ragVisuals=[];pickups=[];obstacles=[];debris=[];vehicleParts=[];boostCount=2;score=0;distance=0;crashScore=0;freeFlight=false;boostTimer=0;speed=0;
  activeLevel=levels[selectedLevel];scene.background.set(activeLevel.sky);scene.fog.color.set(activeLevel.fog);
  runGroup=new THREE.Group();runGroup.name='active-run';scene.add(runGroup);
  buildEnvironment(activeLevel);setupPhysics(activeLevel);buildCourse(activeLevel);
  vehicle=createVehicle(activeLevel,selectedVehicle,[0,.72,4]);runStartZ=4;
  rag=createRagdoll(activeLevel);
  runState='playing';setViewMode('playing');$('#boost-count').textContent=`× ${String(boostCount).padStart(2,'0')}`;$('#score').textContent='00000';$('#distance').textContent='000';$('#progress-fill').style.width='0%';
  camera.position.set(8,5,-6);camera.lookAt(0,1.2,9);cameraTarget.set(0,1,7);
  showBanner('READY TO ROLL?');clock.getDelta();
}
function eject(charge=pushCharge) {
  if(runState!=='playing'||freeFlight||!rag)return;
  freeFlight=true;
  chargingPush=false;
  if(harness){for(const constraint of harness)world.removeConstraint(constraint);harness=null;}
  const forward=(keyState['ArrowUp']||keyState['w']||keyState['W']||touchState.drive)?1:0.65;
  const power=.35+Math.min(1,charge)*.95;
  for(const [name,body] of Object.entries(rag.bodies)) {
    // Carry the ride's momentum into the flight, then add a controlled burst and tumble.
    body.collisionFilterMask=3;
    body.velocity.set(vehicle.body.velocity.x,vehicle.body.velocity.y,vehicle.body.velocity.z);
    const spread=(Math.random()-.5)*2.2;
    body.applyImpulse(new CANNON.Vec3(spread*body.mass*power,body.mass*(name==='chest'?6.4:name==='head'?2.2:1.2)*power,body.mass*(name==='chest'?5.8:3.2)*forward*power),body.position);
    body.angularVelocity.set((Math.random()-.5)*5*power,(Math.random()-.5)*6*power,(Math.random()-.5)*5*power);
  }
  vehicle.body.velocity.y+=1.8;showToast(`EJECT ${Math.round(charge*100)}% — LET IT RIP`);
}
function beginPush(){
  if(runState==='playing'&&!freeFlight&&rag&&!chargingPush){chargingPush=true;pushCharge=0;}
}
function releasePush(){
  if(!chargingPush)return;
  eject(pushCharge);
  pushCharge=0;chargingPush=false;
}
function setPose(index) {
  selectedPose=(Number(index)+ragPoseNames.length)%ragPoseNames.length;
  document.querySelectorAll('.pose-option').forEach(b=>b.classList.toggle('selected',Number(b.dataset.pose)===selectedPose));
  $('#pose-name').textContent=ragPoseNames[selectedPose];
  if(rag&&!freeFlight){
    if(harness){for(const constraint of harness)world.removeConstraint(constraint);harness=null;}
    const savedRag=rag;
    ragLinks=[];ragVisuals=[];
    for(const body of Object.values(savedRag.bodies))world.removeBody(body);
    rag=createRagdoll(activeLevel);
  }
  if(runState==='menu')buildPreview();
  showToast(`${ragPoseNames[selectedPose]} POSE`);
}
function useBoost() {
  if(runState!=='playing')return;
  if(boostCount<=0){showToast('NO BOOST CELLS — GRAB ONE!');return;}
  boostCount--;$('#boost-count').textContent=`× ${String(boostCount).padStart(2,'0')}`;boostTimer=1.5;
  const power=vehicles[selectedVehicle].boost;
  vehicle.body.velocity.z=Math.max(vehicle.body.velocity.z,power);
  vehicle.body.applyImpulse(new CANNON.Vec3(0,vehicleIndexBump(),vehicle.body.mass*2.7),vehicle.body.position);
  if(freeFlight)for(const body of Object.values(rag.bodies))body.applyImpulse(new CANNON.Vec3(0,body.mass*1.8,body.mass*2.5),body.position);
  showToast('⚡ BOOST!');score+=75;
}
function vehicleIndexBump(){return selectedVehicle===2?1.7:selectedVehicle===1?3.2:2.5;}
function updateVehicle(dt) {
  if(!vehicle)return;
  const spec=vehicle.spec, b=vehicle.body;
  const forward=keyState['ArrowUp']||keyState['w']||keyState['W']||touchState.drive;
  const brake=keyState['ArrowDown']||keyState['s']||keyState['S'];
  const target=brake?1.2:forward?spec.max:spec.base;
  const accel=forward?8.2:3.2;
  const vel=b.velocity.z;
  b.velocity.z += THREE.MathUtils.clamp(target-vel,-(brake?13:accel)*dt,(brake?13:accel)*dt);
  const steer=(keyState['ArrowLeft']||keyState['a']||keyState['A']||touchState.left?-1:0)+(keyState['ArrowRight']||keyState['d']||keyState['D']||touchState.right?1:0);
  const steerPower=selectedVehicle===1?7.2:selectedVehicle===2?3.9:5.5;
  const targetX=THREE.MathUtils.clamp(b.position.x+steer*steerPower*dt,-5.7,5.7);
  b.velocity.x=THREE.MathUtils.lerp(b.velocity.x,(targetX-b.position.x)*5,Math.min(dt*4,1));
  if(boostTimer>0){boostTimer-=dt;b.velocity.z=Math.max(b.velocity.z,spec.boost);}
  if(freeFlight){b.angularVelocity.x*=.992;b.angularVelocity.z*=.992;}
  speed=Math.max(0,b.velocity.z);
}
function syncVehicle() {
  if(!vehicle)return;
  const p=vehicle.body.position,q=vehicle.body.quaternion;
  vehicle.group.position.set(p.x,p.y,p.z);vehicle.group.quaternion.set(q.x,q.y,q.z,q.w);
  vehicle.wheels.forEach((wheel,i)=>{wheel.rotation.x+=vehicle.body.velocity.z*.02*(i%2?1:-1);});
}
function syncRagdoll() {
  if(!rag)return;
  for(const {body,mesh} of ragVisuals){mesh.position.set(body.position.x,body.position.y,body.position.z);mesh.quaternion.set(body.quaternion.x,body.quaternion.y,body.quaternion.z,body.quaternion.w);}
  for(const {a,b,mesh} of ragLinks){
    const midX=(a.position.x+b.position.x)/2,midY=(a.position.y+b.position.y)/2,midZ=(a.position.z+b.position.z)/2;
    const dx=b.position.x-a.position.x,dy=b.position.y-a.position.y,dz=b.position.z-a.position.z,len=Math.sqrt(dx*dx+dy*dy+dz*dz);
    mesh.position.set(midX,midY,midZ);mesh.scale.set(1,Math.max(.05,len),1);mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),new THREE.Vector3(dx,dy,dz).normalize());
  }
}
function updatePickups(dt) {
  const head=rag.bodies.chest.position;
  pickups.forEach(p=>{
    if(p.got)return;
    p.group.rotation.y+=dt*1.6;p.group.position.y=.95+Math.sin(clock.elapsedTime*2+p.phase)*.14;
    const dz=Math.abs(vehicle.body.position.z-p.z),dx=Math.abs(vehicle.body.position.x-p.x);
    const ragNear=freeFlight&&Math.hypot(head.x-p.x,head.z-p.z)<1.4;
    if((dz<1.6&&dx<1.9)||ragNear){p.got=true;p.group.visible=false;boostCount++;score+=500;$('#boost-count').textContent=`× ${String(boostCount).padStart(2,'0')}`;showToast('BOOST CELL +1  /  +500');}
  });
}
function updateProgress() {
  const runnerZ=freeFlight?Math.max(vehicle.body.position.z,rag.bodies.chest.position.z):vehicle.body.position.z;
  distance=Math.max(distance,Math.max(0,runnerZ-runStartZ));
  $('#distance').textContent=String(Math.floor(distance)).padStart(3,'0');$('#progress-fill').style.width=`${Math.min(100,distance/RUN_LENGTH*100)}%`;
  const now=performance.now();
  if(freeFlight){
    const tumble=Object.values(rag.bodies).reduce((sum,b)=>sum+b.angularVelocity.length(),0);
    if(tumble>17&&now-lastScoreAt>450){score+=Math.min(70,Math.floor(tumble*1.1));lastScoreAt=now;}
  }
  score=Math.max(score,Math.floor(distance*1.6)+crashScore);$('#score').textContent=String(score).padStart(5,'0');
  if(distance>=RUN_LENGTH){finishRun();return;}
  if(freeFlight&&rag.bodies.chest.position.y<-8){
    // Recover at the next safe patch so a bad landing never ends a run prematurely.
    for(const body of Object.values(rag.bodies)){body.position.set(vehicle.body.position.x+(Math.random()-.5)*.8,1.2+Math.random()*.7,vehicle.body.position.z+.3);body.velocity.set(vehicle.body.velocity.x,0,vehicle.body.velocity.z);body.angularVelocity.set(0,0,0);}
    showToast('RECOVERY CREW: BACK IN THE RUN');score+=125;
  }
}
function finishRun() {
  if(runState!=='playing')return;
  runState='finished';$('#final-distance').textContent=`${Math.floor(distance)} m`;$('#final-score').textContent=String(score).padStart(5,'0');setViewMode('finished');
}
function updateCamera(dt) {
  if(runState==='menu'){
    const t=clock.elapsedTime;camera.position.lerp(new THREE.Vector3(8+Math.sin(t*.12)*.6,5.2,-6.5),Math.min(dt*.5,1));camera.lookAt(0,1,6);
  }else if(vehicle){
    let target;
    if(freeFlight){const b=rag.bodies.chest;target=new THREE.Vector3(b.position.x*.48+vehicle.body.position.x*.52,Math.max(.5,b.position.y*.5+vehicle.body.position.y*.5),Math.max(b.position.z,vehicle.body.position.z));}
    else target=new THREE.Vector3(vehicle.body.position.x*.35,vehicle.body.position.y+.7,vehicle.body.position.z+.7);
    cameraTarget.lerp(target,Math.min(dt*4.2,1));
    const desired=new THREE.Vector3(cameraTarget.x*.32, cameraTarget.y+5.0, cameraTarget.z-10.5);
    camera.position.lerp(desired,Math.min(dt*2.7,1));camera.lookAt(cameraTarget.x,cameraTarget.y+.15,cameraTarget.z+8);
  }
}
function animate() {
  requestAnimationFrame(animate);
  const dt=Math.min(clock.getDelta(),.035);
  if(runState==='playing'&&world){
    if(chargingPush){pushCharge=Math.min(1,pushCharge+dt*.72);}
    updateVehicle(dt);world.step(1/60,dt,3);syncVehicle();syncRagdoll();updatePickups(dt);updateProgress();
  }
  const pushPercent=Math.round(pushCharge*100);
  const pushFill=$('#push-fill'),pushValue=$('#push-value'),pushCard=$('#push-card');
  if(pushFill)pushFill.style.width=`${pushPercent}%`;
  if(pushValue)pushValue.textContent=`${String(pushPercent).padStart(2,'0')}%`;
  if(pushCard)pushCard.classList.toggle('charging',chargingPush);
  if(bannerTimer>0){bannerTimer-=dt;if(bannerTimer<=0)$('#level-banner').classList.remove('show');}
  if(toastTimer>0){toastTimer-=dt;if(toastTimer<=0)$('#toast').classList.remove('show');}
  updateCamera(dt);renderer.render(scene,camera);
}

// Menu preview: low open stunt chassis with a deliberately visible seated ragdoll.
function buildPreview() {
  const level=levels[selectedLevel];scene.background.set(level.sky);scene.fog.color.set(level.fog);
  if(previewGroup)clearGroup(previewGroup);previewGroup=new THREE.Group();scene.add(previewGroup);
  addBoxMesh(previewGroup,'preview-ground',[28,.7,130],mat(level.road,.85),[0,-.38,34]);
  addBoxMesh(previewGroup,'preview-floor',[250,.3,240],mat(level.ground,.9),[0,-.79,34]);
  for(let z=-20;z<110;z+=12)addBoxMesh(previewGroup,'preview-stripe',[.1,.04,4],mat(level.accent,.35,.12,new THREE.Color(level.accent).multiplyScalar(.2)),[0,.01,z]);
  for(const x of [-9,9])addBoxMesh(previewGroup,'preview-edge',[.18,.24,130],mat(level.accent,.34,.1),[x,.05,34]);
  const spec=vehicles[selectedVehicle], bodyMat=mat(spec.color,.32,.3), dark=mat('#1e2526',.4,.15),accent=mat(level.accent,.25,.15,new THREE.Color(level.accent).multiplyScalar(.2));
  const chassis=new THREE.Group();previewGroup.add(chassis);chassis.position.set(0,.38,0);chassis.rotation.y=-.12;
  const width=selectedVehicle===1?1.25:selectedVehicle===2?2.35:1.95;
  addBoxMesh(chassis,'open-deck',[width*.82,.22,2.55],dark,[0,.18,-.05]);
  addBoxMesh(chassis,'front-bumper',[width,.15,.24],bodyMat,[0,.22,1.34]);
  addBoxMesh(chassis,'rear-bumper',[width,.15,.24],bodyMat,[0,.22,-1.34]);
  for(const x of [-width*.48,width*.48]){
    addBoxMesh(chassis,'side-rail',[.12,.13,2.2],bodyMat,[x,.42,-.05]);
    for(const z of [-.97,.97]){
      const wheel=new THREE.Mesh(new THREE.CylinderGeometry(selectedVehicle===2?.49:.38,selectedVehicle===2?.49:.38,.29,24),dark);
      wheel.rotation.z=Math.PI/2;wheel.position.set(x,-.04,z);wheel.castShadow=true;chassis.add(wheel);
      const rim=new THREE.Mesh(new THREE.CylinderGeometry(.19,.19,.3,20),accent);rim.rotation.z=Math.PI/2;rim.position.set(x*1.01,-.04,z);chassis.add(rim);
    }
  }
  // Keep the rider visibly seated above the open deck; no cabin or roof surrounds him.
  const human=new THREE.Group();chassis.add(human);human.position.set(.03,1.18,-.08);human.rotation.x=-.06;
  const skin=mat('#e3d9bd',.72),suit=mat(level.secondary,.45,.08),helmet=mat(level.accent,.24,.2,new THREE.Color(level.accent).multiplyScalar(.18));
  const sphere=(r,m,pos)=>{const a=new THREE.Mesh(new THREE.SphereGeometry(r,16,12),m);a.position.set(...pos);a.castShadow=true;human.add(a);return a;};
  const limb=(from,to,r,m)=>{const a=new THREE.Vector3(...from),b=new THREE.Vector3(...to),mesh=new THREE.Mesh(new THREE.CylinderGeometry(r*.78,r,b.distanceTo(a),12),m);mesh.position.copy(a).add(b).multiplyScalar(.5);mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),b.sub(a).normalize());mesh.castShadow=true;human.add(mesh);};
  sphere(.31,suit,[0,.28,0]);sphere(.36,suit,[0,.86,0]);sphere(.24,helmet,[0,1.42,-.03]);
  limb([-.18,.56,-.02],[-.32,.28,.36],.16,suit);limb([.18,.56,-.02],[.32,.28,.36],.16,suit);
  limb([-.32,.28,.36],[-.36,.12,1.28],.13,suit);limb([.32,.28,.36],[.36,.12,1.28],.13,suit);
  limb([-.28,.82,-.02],[-.48,.56,.24],.11,skin);limb([.28,.82,-.02],[.48,.56,.24],.11,skin);
  limb([-.48,.56,.24],[-.58,.31,.42],.09,suit);limb([.48,.56,.24],[.58,.31,.42],.09,suit);
  addBoxMesh(human,'hand-left',[.18,.12,.18],skin,[-.58,.27,.43]);addBoxMesh(human,'hand-right',[.18,.12,.18],skin,[.58,.27,.43]);
  // floating course props
  for(const [x,z] of [[-5,8],[5,18],[-4,29],[4,43]]){const r=new THREE.Mesh(new THREE.TorusGeometry(.8,.045,8,32),accent);r.position.set(x,2.5,z);r.rotation.y=.5;previewGroup.add(r);}
}
function togglePause(){if(runState==='playing'){runState='paused';setViewMode('paused');}else if(runState==='paused'){runState='playing';setViewMode('playing');clock.getDelta();}}

// UI and controls
$('#start-btn').addEventListener('click',startRun);
$('#pause-btn').addEventListener('click',togglePause);
$('#resume-btn').addEventListener('click',togglePause);
$('#quit-btn').addEventListener('click',()=>{runState='menu';world=null;if(runGroup)clearGroup(runGroup);runGroup=null;buildPreview();setViewMode('menu');});
$('#again-btn').addEventListener('click',startRun);
$('#menu-btn').addEventListener('click',()=>{runState='menu';world=null;if(runGroup)clearGroup(runGroup);runGroup=null;buildPreview();setViewMode('menu');});
$('#boost-use').addEventListener('click',useBoost);
$('#sound-btn').addEventListener('click',()=>{muted=!muted;$('#sound-btn').innerHTML=muted?'♫ <span>MUTED</span>':'♫ <span>SOUND</span>';});
document.querySelectorAll('.level-option').forEach(b=>b.addEventListener('click',()=>{chooseLevel(Number(b.dataset.level));if(runState==='menu')buildPreview();}));
document.querySelectorAll('.vehicle-option').forEach(b=>b.addEventListener('click',()=>{selectedVehicle=Number(b.dataset.vehicle);document.querySelectorAll('.vehicle-option').forEach(x=>x.classList.toggle('selected',x===b));$('#vehicle-label').textContent=vehicles[selectedVehicle].name;if(runState==='menu')buildPreview();}));
document.querySelectorAll('.pose-option').forEach(b=>b.addEventListener('click',()=>setPose(Number(b.dataset.pose))));
$('#pose-prev').addEventListener('click',()=>setPose(selectedPose-1));
$('#pose-next').addEventListener('click',()=>setPose(selectedPose+1));
window.addEventListener('keydown',e=>{keyState[e.key]=true;if(['ArrowUp','ArrowDown','ArrowLeft','ArrowRight',' '].includes(e.key))e.preventDefault();if(e.repeat)return;if(e.key===' '||e.key==='Spacebar')beginPush();if(e.key.toLowerCase()==='f')useBoost();if(e.key.toLowerCase()==='p'||e.key==='Escape')togglePause();if(e.key.toLowerCase()==='r'&&runState==='playing')startRun();});
window.addEventListener('keyup',e=>{if(e.key===' '||e.key==='Spacebar')releasePush();keyState[e.key]=false;});
document.querySelectorAll('[data-control]').forEach(button=>{
  const control=button.dataset.control;
  const down=e=>{e.preventDefault();if(control==='eject'){beginPush();return;}if(control==='boost'){useBoost();return;}touchState[control]=true;};
  const up=e=>{e.preventDefault();if(control==='eject'){releasePush();return;}touchState[control]=false;};
  button.addEventListener('pointerdown',down);button.addEventListener('pointerup',up);button.addEventListener('pointercancel',up);button.addEventListener('pointerleave',up);
});
window.addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setPixelRatio(Math.min(devicePixelRatio,1.8));renderer.setSize(innerWidth,innerHeight);});

buildPreview();camera.position.set(8,5.2,-6.5);camera.lookAt(0,1,6);animate();
