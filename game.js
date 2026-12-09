import * as THREE from 'three';

const game = document.getElementById('game');
const menu = document.getElementById('menu');
const hud = document.getElementById('hud');
const endScreen = document.getElementById('endScreen');
const timerEl = document.getElementById('timer');
const toastEl = document.getElementById('toast');
const interactionEl = document.getElementById('interaction');

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x9eb2bd);
scene.fog = new THREE.Fog(0x9eb2bd, 18, 58);

const camera = new THREE.PerspectiveCamera(68, innerWidth / innerHeight, 0.1, 100);
const renderer = new THREE.WebGLRenderer({ antialias:true, powerPreference:'high-performance' });
renderer.setSize(innerWidth, innerHeight);
renderer.setPixelRatio(Math.min(devicePixelRatio, 1.6));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.05;
game.prepend(renderer.domElement);

scene.add(new THREE.HemisphereLight(0xddeeff, 0x625445, 2.0));
const sun = new THREE.DirectionalLight(0xffe0bd, 3.0);
sun.position.set(-8, 14, 7);
sun.castShadow = true;
sun.shadow.mapSize.set(1024,1024);
sun.shadow.camera.left = -18; sun.shadow.camera.right = 18;
sun.shadow.camera.top = 18; sun.shadow.camera.bottom = -18;
scene.add(sun);

const mats = {
  wall: new THREE.MeshStandardMaterial({color:0xd8d0c3, roughness:.92}),
  darkWall: new THREE.MeshStandardMaterial({color:0x34414a, roughness:.9}),
  floor: new THREE.MeshStandardMaterial({color:0x776b5e, roughness:.9}),
  wood: new THREE.MeshStandardMaterial({color:0x704a31, roughness:.78}),
  woodLight: new THREE.MeshStandardMaterial({color:0xb17b4d, roughness:.75}),
  metal: new THREE.MeshStandardMaterial({color:0x69757b, metalness:.72, roughness:.35}),
  fabric: new THREE.MeshStandardMaterial({color:0x304c5a, roughness:1}),
  orange: new THREE.MeshStandardMaterial({color:0xff6b35, roughness:.65}),
  gold: new THREE.MeshStandardMaterial({color:0xc49a4a, metalness:.55, roughness:.35}),
  white: new THREE.MeshStandardMaterial({color:0xf0ece2, roughness:.8}),
  glass: new THREE.MeshStandardMaterial({color:0x8ab7c4, transparent:true, opacity:.32, roughness:.1})
};

function box(name, x,y,z, sx,sy,sz, material, opts={}) {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(sx,sy,sz), material);
  mesh.name = name; mesh.position.set(x,y,z);
  mesh.castShadow = opts.castShadow !== false;
  mesh.receiveShadow = true;
  scene.add(mesh);
  return mesh;
}

function buildHotel() {
  // Main room and connected lobby feel
  box('floor',0,-.18,0,30,.35,24,mats.floor,{castShadow:false});
  box('back wall',0,3,-12,30,6,.5,mats.wall);
  box('left wall',-15,3,0,.5,6,24,mats.wall);
  box('right wall',15,3,0,.5,6,24,mats.wall);
  box('front wall left',-10,3,12,10,6,.5,mats.wall);
  box('front wall right',10,3,12,10,6,.5,mats.wall);
  box('front wall header',0,5.4,12,10,1.2,.5,mats.wall);
  box('reception accent',0,2.7,-11.65,9,5.4,.12,mats.darkWall);
  box('reception desk',0,.65,-8.8,6,1.3,1.3,mats.woodLight);
  box('desk top',0,1.35,-8.8,6.3,.15,1.5,mats.gold);
  box('hotel sign',0,3.4,-11.52,5,.8,.1,mats.orange);
  // pillars
  for (const x of [-12,-7,7,12]) box('pillar',x,3,-5,.45,6,.45,mats.white);
  // ceiling beams and lamps
  for (const x of [-9,-3,3,9]) {
    box('ceiling beam',x,5.8,0,.12,.18,22,mats.wood);
    const lamp = new THREE.PointLight(0xffd9a8, 38, 13);
    lamp.position.set(x,5.1,0); scene.add(lamp);
    const shade = new THREE.Mesh(new THREE.CylinderGeometry(.38,.55,.2,16),mats.gold);
    shade.position.set(x,5.25,0); scene.add(shade);
  }
  // windows on right side
  for (const z of [-7,-2,3,8]) {
    box('window frame',14.72,3,z,.12,3.5,3.2,mats.wood);
    box('window glass',14.64,3,z,.08,3.1,2.8,mats.glass);
  }
  // carpet
  box('carpet',0,.015,2,11,.035,9,new THREE.MeshStandardMaterial({color:0x35444a,roughness:1}),{castShadow:false});
  // sofas
  for (const x of [-5.4,5.4]) {
    box('sofa base',x,.45,1,3.3,.65,1.25,mats.fabric);
    box('sofa back',x,.95,.42,3.3,1.15,.35,mats.fabric);
    for (const dx of [-1.1,1.1]) box('sofa arm',x+dx,.75,1, .35,.8,1.3,mats.fabric);
    for (const dx of [-.7,.7]) box('cushion',x+dx,.9,.9,.8,.25,.8,mats.orange);
  }
  box('coffee table',0,.55,1.7,3.2,.18,1.5,mats.woodLight);
  for (const x of [-1.3,1.3]) for (const z of [1.15,2.25]) box('table leg',x,.25,z,.13,.55,.13,mats.metal);
  // plants
  for (const [x,z] of [[-12,8],[12,-9],[-12,-9]]) {
    const pot = new THREE.Mesh(new THREE.CylinderGeometry(.45,.55,.8,12),mats.wood);
    pot.position.set(x,.4,z); scene.add(pot);
    const leaves = new THREE.Mesh(new THREE.SphereGeometry(1.05,12,10),new THREE.MeshStandardMaterial({color:0x3d704d,roughness:1}));
    leaves.position.set(x,1.6,z); leaves.scale.set(.8,1.2,.8); leaves.castShadow=true; scene.add(leaves);
  }
  // doors to side rooms
  for (const z of [-4,5]) {
    box('door frame',-14.68,1.6,z,.15,3.3,2.2,mats.wood);
    box('door',-14.57,1.5,z,.12,3,1.9,mats.woodLight);
    const knob = new THREE.Mesh(new THREE.SphereGeometry(.09,10,8),mats.gold);
    knob.position.set(-14.45,1.45,z+.55); scene.add(knob);
  }
  // ceiling
  box('ceiling',0,6.2,0,30,.3,24,mats.white);
}

buildHotel();

// Player character: stylized worker with simple detailed body parts.
const player = new THREE.Group();
const bodyMat = new THREE.MeshStandardMaterial({color:0x263e54,roughness:.8});
const skinMat = new THREE.MeshStandardMaterial({color:0xc58f6b,roughness:.9});
const pantsMat = new THREE.MeshStandardMaterial({color:0x202b36,roughness:.9});
const shoeMat = new THREE.MeshStandardMaterial({color:0x17191c,roughness:.9});
const torso = new THREE.Mesh(new THREE.CapsuleGeometry(.38,.62,5,10),bodyMat);
torso.position.y=1.25; torso.castShadow=true; player.add(torso);
const head = new THREE.Mesh(new THREE.SphereGeometry(.29,16,12),skinMat);
head.position.y=2.05; head.castShadow=true; player.add(head);
const hair = new THREE.Mesh(new THREE.SphereGeometry(.3,14,8,0,Math.PI*2,0,Math.PI*.55),new THREE.MeshStandardMaterial({color:0x29221d}));
hair.position.y=2.16; player.add(hair);
const legs=[];
for (const x of [-.17,.17]) {
  const leg = new THREE.Mesh(new THREE.CapsuleGeometry(.13,.48,4,8),pantsMat);
  leg.position.set(x,.48,0); leg.castShadow=true; player.add(leg); legs.push(leg);
  const shoe = new THREE.Mesh(new THREE.BoxGeometry(.25,.13,.4),shoeMat);
  shoe.position.set(x,.12,-.08); player.add(shoe);
}
const badge = new THREE.Mesh(new THREE.BoxGeometry(.22,.18,.025),mats.orange);
badge.position.set(0,1.5,-.365); player.add(badge);
player.position.set(0,0,8);
scene.add(player);

const items = [];
function makeItem(id,label,x,z,color,shape='box') {
  let mesh;
  const material = new THREE.MeshStandardMaterial({color,roughness:.7});
  if (shape==='sphere') mesh = new THREE.Mesh(new THREE.SphereGeometry(.42,18,14),material);
  else if (shape==='cylinder') mesh = new THREE.Mesh(new THREE.CylinderGeometry(.28,.32,.9,16),material);
  else mesh = new THREE.Mesh(new THREE.BoxGeometry(.85,.85,.65),material);
  mesh.position.set(x,.48,z); mesh.castShadow=true; mesh.receiveShadow=true;
  mesh.userData = {id,label,home:new THREE.Vector3(x,.48,z),delivered:false};
  scene.add(mesh); items.push(mesh);
  // glowing destination marker
  const ring = new THREE.Mesh(new THREE.TorusGeometry(.72,.045,8,32),new THREE.MeshBasicMaterial({color:0x70e39a}));
  ring.rotation.x=Math.PI/2; ring.position.set(x<0?-3.8:3.8,.06,x<0?-4:-4);
  scene.add(ring);
  mesh.userData.target = ring.position.clone();
  mesh.userData.targetRing = ring;
  const beam = new THREE.Mesh(new THREE.CylinderGeometry(.02,.02,1.8,8),new THREE.MeshBasicMaterial({color:0x70e39a,transparent:true,opacity:.3}));
  beam.position.set(ring.position.x,.95,ring.position.z); scene.add(beam);
  return mesh;
}
makeItem('suitcase','Suitcase',-10,7,0xc18b42,'box');
makeItem('lamp','Lamp',10,7,0xe0c15a,'cylinder');
makeItem('box','Supply box',-10,-7,0x8b6849,'box');

// Add visual detail to suitcase
const suitcase=items[0];
const handle=box('suitcase handle',-10,.98,7,.42,.08,.08,mats.metal);
suitcase.userData.handle=handle;

const keys={};
let started=false, ended=false, held=null, timeLeft=240, last=performance.now();
let yaw=0, pitch=-.18, cameraDistance=6.5;
const clock=new THREE.Clock();

window.addEventListener('keydown',e=>{keys[e.code]=true;if(e.code==='KeyE'&&started&&!ended)interact();});
window.addEventListener('keyup',e=>keys[e.code]=false);
let dragging=false, lastX=0, lastY=0;
renderer.domElement.addEventListener('click',()=>{if(started&&!ended)renderer.domElement.requestPointerLock?.();});
document.addEventListener('pointerlockchange',()=>{dragging=document.pointerLockElement===renderer.domElement;});
document.addEventListener('mousemove',e=>{
  if(!dragging)return;
  yaw-=e.movementX*.0025;
  pitch=Math.max(-.65,Math.min(.35,pitch-e.movementY*.002));
});
document.addEventListener('pointerlockerror',()=>{});
window.addEventListener('resize',()=>{
  camera.aspect=innerWidth/innerHeight; camera.updateProjectionMatrix();
  renderer.setSize(innerWidth,innerHeight);
});

function nearestItem() {
  let best=null, dist=2.25;
  for(const item of items) {
    if(item.userData.delivered || item===held) continue;
    const d=item.position.distanceTo(new THREE.Vector3(player.position.x,.48,player.position.z));
    if(d<dist){dist=d;best=item;}
  }
  return best;
}
function interact() {
  if(held) {
    const dropPos=player.position.clone().add(new THREE.Vector3(Math.sin(yaw)*1.35,0,-Math.cos(yaw)*1.35));
    held.position.set(dropPos.x,.48,dropPos.z);
    held=null;
    showToast('OBJECT DROPPED');
    return;
  }
  const item=nearestItem();
  if(item) {
    held=item;
    showToast(item.userData.label.toUpperCase()+' PICKED UP');
  }
}
function showToast(msg) {
  toastEl.textContent=msg; toastEl.classList.add('show');
  clearTimeout(showToast.timeout); showToast.timeout=setTimeout(()=>toastEl.classList.remove('show'),1500);
}
function updateObjectives() {
  let complete=0;
  for(const item of items) {
    const d=item.position.distanceTo(item.userData.target);
    if(!item.userData.delivered && d<1.25) {
      item.userData.delivered=true;
      item.position.set(item.userData.target.x,.48,item.userData.target.z);
      if(held===item) held=null;
      showToast(item.userData.label.toUpperCase()+' DELIVERED!');
    }
    if(item.userData.delivered) complete++;
    const row=document.querySelector(`[data-objective="${item.userData.id}"]`);
    if(row) {row.classList.toggle('done',item.userData.delivered);row.querySelector('.check').textContent=item.userData.delivered?'✓':'○';}
  }
  document.getElementById('progressFill').style.width=(complete/3*100)+'%';
  document.getElementById('progressText').textContent=`${complete} / 3 TASKS COMPLETE`;
  if(complete===3) finish(true);
}
function finish(won) {
  if(ended)return; ended=true;
  document.exitPointerLock?.();
  document.getElementById('resultEyebrow').textContent=won?'SHIFT COMPLETE':'SHIFT FAILED';
  document.getElementById('resultTitle').textContent=won?'GOOD WORK!':'TIME IS UP!';
  document.getElementById('resultMessage').textContent=won?'The VIP is impressed. Your boss is almost happy.':'The VIP arrived and the room was not ready. Your boss wants a word.';
  const count=items.filter(i=>i.userData.delivered).length;
  document.getElementById('finalScore').textContent=`${count} / 3 OBJECTIVES`;
  endScreen.classList.remove('hidden');
}
function resetGame() {
  ended=false; started=true; timeLeft=240; held=null;
  for(const item of items){item.position.copy(item.userData.home);item.userData.delivered=false;}
  player.position.set(0,0,8); yaw=0; pitch=-.18;
  document.querySelectorAll('.objective').forEach(r=>{r.classList.remove('done');r.querySelector('.check').textContent='○';});
  document.getElementById('progressFill').style.width='0%';
  document.getElementById('progressText').textContent='0 / 3 TASKS COMPLETE';
  menu.classList.add('hidden'); endScreen.classList.add('hidden'); hud.classList.remove('hidden');
  showToast('FIND THE SUITCASE!');
}
document.getElementById('startButton').addEventListener('click',resetGame);
document.getElementById('retryButton').addEventListener('click',resetGame);

function updatePlayer(dt) {
  const forward=new THREE.Vector3(Math.sin(yaw),0,-Math.cos(yaw));
  const right=new THREE.Vector3(Math.cos(yaw),0,Math.sin(yaw));
  const move=new THREE.Vector3();
  if(keys.KeyW)move.add(forward);
  if(keys.KeyS)move.sub(forward);
  if(keys.KeyD)move.add(right);
  if(keys.KeyA)move.sub(right);
  if(move.lengthSq()>0) {
    move.normalize();
    const speed=(keys.ShiftLeft||keys.ShiftRight)?7.2:4.6;
    player.position.addScaledVector(move,speed*dt);
    player.rotation.y=Math.atan2(move.x,move.z)+Math.PI;
    const swing=Math.sin(performance.now()*.012)*.42;
    legs[0].rotation.x=swing; legs[1].rotation.x=-swing;
  } else {legs[0].rotation.x=0;legs[1].rotation.x=0;}
  player.position.x=THREE.MathUtils.clamp(player.position.x,-13.2,13.2);
  player.position.z=THREE.MathUtils.clamp(player.position.z,-10.5,10.5);
  if(held) {
    const pos=player.position.clone().add(new THREE.Vector3(Math.sin(yaw)*.85,.0,-Math.cos(yaw)*.85));
    held.position.set(pos.x,1.15,pos.z);
    held.rotation.y=player.rotation.y;
    if(held.userData.handle)held.userData.handle.position.set(pos.x,1.65,pos.z);
  }
}
function updateCamera() {
  const target=player.position.clone().add(new THREE.Vector3(0,1.45,0));
  const horizontal=Math.cos(pitch)*cameraDistance;
  const offset=new THREE.Vector3(Math.sin(yaw)*horizontal,Math.sin(-pitch)*cameraDistance+1.2,Math.cos(yaw)*horizontal);
  camera.position.copy(target).add(offset);
  camera.lookAt(target);
}
function animate(now) {
  requestAnimationFrame(animate);
  const dt=Math.min(clock.getDelta(),.04);
  if(started&&!ended) {
    updatePlayer(dt);
    updateObjectives();
    timeLeft-=dt;
    if(timeLeft<=0){timeLeft=0;finish(false);}
    const mins=Math.floor(timeLeft/60),secs=Math.floor(timeLeft%60);
    timerEl.textContent=`${String(mins).padStart(2,'0')}:${String(secs).padStart(2,'0')}`;
    const near=held?null:nearestItem();
    interactionEl.classList.toggle('hidden',!near&&!held);
    interactionEl.textContent=held?'E · DROP':near?'E · PICK UP':'';
  }
  updateCamera();
  renderer.render(scene,camera);
}
requestAnimationFrame(animate);
