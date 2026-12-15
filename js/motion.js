/* Lightweight Three.js WebGL decorative particles; CSS remains the universal fallback. */
(function () {
  "use strict";
  const canvas = document.getElementById("hero-canvas");
  if (!canvas || window.matchMedia("(prefers-reduced-motion: reduce)").matches || !window.THREE) return;
  try {
    const THREE = window.THREE;
    const renderer = new THREE.WebGLRenderer({canvas,alpha:true,antialias:true});
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45,1,0.1,100);
    camera.position.z = 8;
    const count = 75, positions = new Float32Array(count*3);
    for(let i=0;i<count;i++){ positions[i*3]=(Math.random()-.5)*13; positions[i*3+1]=(Math.random()-.5)*7; positions[i*3+2]=(Math.random()-.5)*2; }
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position",new THREE.BufferAttribute(positions,3));
    const material = new THREE.PointsMaterial({color:0x8b865c,size:.035,transparent:true,opacity:.65});
    const points = new THREE.Points(geometry,material); scene.add(points);
    let width=0,height=0,raf=0,visible=true;
    function resize(){ const rect=canvas.getBoundingClientRect(); width=rect.width;height=rect.height; renderer.setSize(width,height,false); camera.aspect=width/Math.max(height,1);camera.updateProjectionMatrix(); }
    const observer = new ResizeObserver(resize); observer.observe(canvas); resize();
    const visibility = new IntersectionObserver(entries=>{visible=entries[0].isIntersecting; if(visible) animate();},{threshold:0});
    visibility.observe(canvas);
    function animate(){ if(!visible || document.hidden) return; points.rotation.y += .0005; points.rotation.x = Math.sin(Date.now()*.00015)*.04; renderer.render(scene,camera); raf=requestAnimationFrame(animate); }
    document.addEventListener("visibilitychange",()=>{if(!document.hidden && visible) animate();else cancelAnimationFrame(raf);});
    animate();
  } catch(error) { console.info("Decorative motion unavailable; CSS design remains active.",error); }
})();