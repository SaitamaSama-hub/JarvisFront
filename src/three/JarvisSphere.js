import * as THREE from "three";

export function createJarvisSphere(canvas) {
  const scene = new THREE.Scene();

  const camera = new THREE.PerspectiveCamera(
    75,
    window.innerWidth / window.innerHeight,
    0.1,
    1000
  );
  camera.position.z = 5;

  const renderer = new THREE.WebGLRenderer({
    canvas : canvas, 
    alpha: true
  });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(window.devicePixelRatio);
  renderer.setClearColor(0x111111);

  //geometrie anle sphere
  const geometry = new THREE.SphereGeometry(1.5, 64, 64);
  const material = new THREE.PointsMaterial({
    color: 0x00ffff,
    size: 0.02
  });

  const sphere = new THREE.Points(geometry, material);
  scene.add(sphere);

  function animate() {
    requestAnimationFrame(animate);
    sphere.rotation.y += 0.01; //speed anle izy
    renderer.render(scene, camera);
  }

  animate();
}
