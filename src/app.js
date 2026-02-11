import * as THREE from "../node_modules/three/build/three.module.js";


// Grab the canvas
const canvas = document.getElementById("scene");

if (!canvas) {
  console.error("Canvas element not found!");
} else {
  console.log("Canvas found:", canvas);
}

// Scene & Camera
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(
  75,
  window.innerWidth / window.innerHeight,
  0.1,
  1000
);
camera.position.z = 5;

// Renderer
const renderer = new THREE.WebGLRenderer({ canvas: canvas, alpha: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(window.devicePixelRatio);

// Sphere geometry
const geometry = new THREE.SphereGeometry(1.5, 32, 32);
const material = new THREE.PointsMaterial({ color: 0x00ffff, size: 0.1 });
const sphere = new THREE.Points(geometry, material);
scene.add(sphere);

// Animation loop
function animate() {
  requestAnimationFrame(animate);

  // Rotate sphere
  sphere.rotation.y += 0.01;
  sphere.rotation.x += 0.005;

  renderer.render(scene, camera);
}

animate();

// Handle window resize
window.addEventListener("resize", () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

