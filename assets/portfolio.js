/* Three.js ambient scene and small interaction details. */
if (!window.THREE) {
  document.querySelector('#webgl').style.display = 'none';
  document.querySelectorAll('.reveal').forEach(function (section) { section.classList.add('visible'); });
}
if (window.THREE) {
const canvas = document.querySelector('#webgl');
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(52, innerWidth / innerHeight, .1, 100);
camera.position.set(0, 0, 8);
const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2)); renderer.setSize(innerWidth, innerHeight);
const group = new THREE.Group(); scene.add(group);
const geometry = new THREE.IcosahedronGeometry(1.65, 2);
const material = new THREE.MeshBasicMaterial({ color: 0x5b9eff, wireframe: true, transparent: true, opacity: .16 });
const orb = new THREE.Mesh(geometry, material); orb.position.set(2.9, .2, -1); group.add(orb);
const ring = new THREE.Mesh(new THREE.TorusGeometry(2.25, .012, 8, 100), new THREE.MeshBasicMaterial({ color: 0xa8ff5a, transparent: true, opacity: .25 })); ring.rotation.x = 1.05; ring.position.set(2.9, .2, -1); group.add(ring);
const dots = new THREE.BufferGeometry(), points = []; for(let i=0;i<240;i++){const r=4+Math.random()*6, t=Math.random()*Math.PI*2, p=Math.acos(2*Math.random()-1); points.push(r*Math.sin(p)*Math.cos(t),r*Math.sin(p)*Math.sin(t),r*Math.cos(p)-3)} dots.setAttribute('position',new THREE.Float32BufferAttribute(points,3)); scene.add(new THREE.Points(dots,new THREE.PointsMaterial({color:0x8db7ed,size:.025,transparent:true,opacity:.55})));
let mouseX=0, mouseY=0; addEventListener('pointermove', e=>{mouseX=(e.clientX/innerWidth-.5);mouseY=(e.clientY/innerHeight-.5)}); addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight)});
function animate(t){requestAnimationFrame(animate);orb.rotation.y=t*.00016;orb.rotation.x=t*.00009;ring.rotation.z=t*.00008;group.rotation.y+=(mouseX*.25-group.rotation.y)*.015;group.rotation.x+=(-mouseY*.18-group.rotation.x)*.015;renderer.render(scene,camera)}animate();
document.querySelector('#year').textContent = new Date().getFullYear();
const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting)e.target.classList.add('visible')}),{threshold:.14});document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));
}
