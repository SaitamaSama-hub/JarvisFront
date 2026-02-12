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
    canvas,
    alpha: true
  });
  renderer.setSize(window.innerWidth, window.innerHeight);

  const geometry = new THREE.SphereGeometry(1.5, 32, 32);
  const material = new THREE.PointsMaterial({
    color: 0x00ffff,
    size: 0.1
  });

  const sphere = new THREE.Points(geometry, material);
  scene.add(sphere);

  //  audio setupp
  const audioPath = new URL("../../assets/sounds/demo_voice.mp3", import.meta.url).href;
  const audio = new Audio(audioPath);
  console.log("Audio path:", audioPath);

  const audioContext = new (window.AudioContext || window.webkitAudioContext)();
  const analyser = audioContext.createAnalyser();
  analyser.fftSize = 256;

  const source = audioContext.createMediaElementSource(audio);
  source.connect(analyser);
  analyser.connect(audioContext.destination);

  const dataArray = new Uint8Array(analyser.frequencyBinCount);

  //  Play audio on click
  window.addEventListener("click", async () => {
    await audioContext.resume();
    audio.play();
    audio.play().catch(err => console.error("PLAY ERROR:", err));

  });

  function animate() {
    requestAnimationFrame(animate);

    analyser.getByteFrequencyData(dataArray);

    let intensity =
      dataArray.reduce((a, b) => a + b, 0) / dataArray.length;

    let scale = 1 + intensity * 0.002;

    sphere.scale.set(scale, scale, scale);
    sphere.rotation.y += 0.002;

    renderer.render(scene, camera);
  }

  animate();
}
