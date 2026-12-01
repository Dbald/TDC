import { useEffect, useRef } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import type { GLTF } from "three/examples/jsm/loaders/GLTFLoader.js";

/**
 * The city model is not currently rendered — `scene.add(loaded)` below is
 * commented out — and the asset is ~21 MB uncompressed, so loading it would
 * cost every visitor that download for nothing.
 *
 * To bring it back: compress the .glb (Draco or meshopt), drop it at
 * `public/models/city.glb`, flip this to true, and uncomment `scene.add(loaded)`.
 * Kept as a runtime path rather than a bundled import so the asset never ships
 * while the flag is off.
 */
const ENABLE_CITY_MODEL = false;
const MODEL_URL = "/models/city.glb";

const HeroCanvas = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    // === SCENE ===
    const scene = new THREE.Scene();

    // === CAMERA ===
    const camera = new THREE.PerspectiveCamera(
      75,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    camera.position.z = 4;

    // === RENDERER ===
    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    containerRef.current.appendChild(renderer.domElement);

    // === PARTICLES ===
    const isMobile = window.innerWidth < 768;
    const particlesCount = isMobile ? 400 : 1000;

    const particlesGeometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particlesCount * 3);
    const colors = new Float32Array(particlesCount * 3);

    const color1 = new THREE.Color("#B026FF");
    const color2 = new THREE.Color("#00FFFF");
    const color3 = new THREE.Color("#39FF14");

    for (let i = 0; i < particlesCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 50;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 50;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 50;

      const colorIndex = i % 3;
      const c = colorIndex === 0 ? color1 : colorIndex === 1 ? color2 : color3;
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }

    particlesGeometry.setAttribute(
      "position",
      new THREE.BufferAttribute(positions, 3)
    );
    particlesGeometry.setAttribute(
      "color",
      new THREE.BufferAttribute(colors, 3)
    );

    const particlesMaterial = new THREE.PointsMaterial({
      size: isMobile ? 0.09 : 0.08,
      transparent: true,
      opacity: 0.8,
      vertexColors: true,
      depthWrite: false,
    });

    const particlesMesh = new THREE.Points(
      particlesGeometry,
      particlesMaterial
    );
    scene.add(particlesMesh);

    // === LIGHTS ===
    scene.add(new THREE.AmbientLight(0xffffff, 0.6));

    const directionalLight = new THREE.DirectionalLight(0xffffff, 1.6);
    directionalLight.position.set(5, 10, -10);
    scene.add(directionalLight);

    // === MODEL LOADING ===
    let model: THREE.Object3D | null = null;
    let mixer: THREE.AnimationMixer | null = null;
    const clock = new THREE.Clock();

    if (ENABLE_CITY_MODEL) {
      const loader = new GLTFLoader();
      loader.load(
        MODEL_URL,
        (gltf: GLTF) => {
          const loaded = gltf.scene;
          model = loaded;

          loaded.position.set(3, -1, -3);
          loaded.rotation.set(0, 0, 0);
          loaded.scale.set(2, 2, 2);

          // scene.add(loaded);

          if (gltf.animations && gltf.animations.length > 0) {
            mixer = new THREE.AnimationMixer(loaded);
            mixer.clipAction(gltf.animations[0]).play();
          }
        },
        undefined,
        (error: unknown) => console.error("Model load error:", error)
      );
    }

    // === RESIZE ===
    const handleResize = () => {
      const width = window.innerWidth;
      const height = window.innerHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };
    window.addEventListener("resize", handleResize);

    // === MOUSE PARALLAX ===
    const mouse = { x: 0, y: 0 };
    const handleMouseMove = (e: MouseEvent) => {
      mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    document.addEventListener("mousemove", handleMouseMove);

    // === ANIMATION LOOP ===
    let animationId: number;

    const animate = () => {
      animationId = requestAnimationFrame(animate);

      const time = performance.now() * 0.0002;
      const delta = clock.getDelta();

      // particle movement
      particlesMesh.rotation.x += 0.0005 + mouse.y * 0.0004;
      particlesMesh.rotation.y += 0.0003 + mouse.x * 0.0004;

      const breathing = 0.6 + Math.sin(time * 4) * 0.2;
      particlesMaterial.opacity = breathing;

      particlesMesh.position.z = Math.sin(time) * 2;

      // model animation
      if (mixer) mixer.update(delta);
      if (model) model.rotation.y += 0.00003;

      renderer.render(scene, camera);
    };

    animate();

    // === CLEANUP ===
    return () => {
      window.removeEventListener("resize", handleResize);
      document.removeEventListener("mousemove", handleMouseMove);
      cancelAnimationFrame(animationId);

      particlesGeometry.dispose();
      particlesMaterial.dispose();
      renderer.dispose();

      if (containerRef.current?.contains(renderer.domElement)) {
        containerRef.current.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div ref={containerRef} className="absolute inset-0" aria-hidden="true" />
  );
};

export default HeroCanvas;
