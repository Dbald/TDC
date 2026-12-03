import { useEffect, useRef, useState } from "react";
import type { Mesh, Texture } from "three";
import { cn } from "@/lib/utils";

type Props = {
  src: string;
  /** Text alternative for the object. */
  label: string;
  className?: string;
};

/**
 * The 3D TDC mark: a GLB that turns slowly and can be dragged around.
 *
 * Three.js is imported only when the element first comes near the viewport,
 * so it stays out of the page's main bundle. With reduced motion the object
 * holds a single three-quarter pose. Everything is disposed on unmount.
 */
const TdcObject = ({ src, label, className }: Props) => {
  const hostRef = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);
  const [failed, setFailed] = useState(false);

  // Wait until it is about to be seen before loading anything
  useEffect(() => {
    const el = hostRef.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      setNear(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setNear(true);
          io.disconnect();
        }
      },
      { rootMargin: "300px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!near) return;
    const host = hostRef.current;
    if (!host) return;
    let disposed = false;
    let cleanup = () => {};

    (async () => {
      const THREE = await import("three");
      const { GLTFLoader } = await import("three/examples/jsm/loaders/GLTFLoader.js");
      const { RoomEnvironment } = await import("three/examples/jsm/environments/RoomEnvironment.js");
      if (disposed) return;

      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.domElement.style.cssText = "width:100%;height:100%;display:block;touch-action:pan-y;cursor:grab";
      host.appendChild(renderer.domElement);

      const scene = new THREE.Scene();
      const pmrem = new THREE.PMREMGenerator(renderer);
      const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
      scene.environment = envTex;
      const key = new THREE.DirectionalLight(0xffffff, 1.4);
      key.position.set(2, 3, 4);
      scene.add(key);

      const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100);
      camera.position.set(0, 0, 4.2);

      const pivot = new THREE.Group();
      scene.add(pivot);

      const gltf = await new GLTFLoader().loadAsync(src).catch(() => null);
      if (disposed) return;
      if (!gltf) {
        setFailed(true);
        return;
      }
      const model = gltf.scene;
      // Centre and normalise to a unit-ish size so any export frames the same
      const box = new THREE.Box3().setFromObject(model);
      const size = box.getSize(new THREE.Vector3());
      const centre = box.getCenter(new THREE.Vector3());
      model.position.sub(centre);
      const scale = 2.35 / Math.max(size.x, size.y, size.z);
      model.scale.setScalar(scale);
      pivot.add(model);
      pivot.rotation.set(0.06, -0.45, 0);

      const resize = () => {
        const w = host.clientWidth;
        const h = host.clientHeight;
        if (!w || !h) return;
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
      };
      resize();
      const ro = new ResizeObserver(resize);
      ro.observe(host);

      // Drag to turn; let go and it eases back into its slow spin
      let dragging = false;
      let lastX = 0;
      let lastY = 0;
      let velocity = reduce ? 0 : 0.35;
      const onDown = (e: PointerEvent) => {
        dragging = true;
        lastX = e.clientX;
        lastY = e.clientY;
        renderer.domElement.style.cursor = "grabbing";
        renderer.domElement.setPointerCapture(e.pointerId);
      };
      const onMove = (e: PointerEvent) => {
        if (!dragging) return;
        const dx = e.clientX - lastX;
        const dy = e.clientY - lastY;
        lastX = e.clientX;
        lastY = e.clientY;
        pivot.rotation.y += dx * 0.01;
        pivot.rotation.x = Math.max(-0.6, Math.min(0.6, pivot.rotation.x + dy * 0.006));
        velocity = dx * 0.6;
      };
      const onUp = () => {
        dragging = false;
        renderer.domElement.style.cursor = "grab";
      };
      renderer.domElement.addEventListener("pointerdown", onDown);
      renderer.domElement.addEventListener("pointermove", onMove);
      renderer.domElement.addEventListener("pointerup", onUp);
      renderer.domElement.addEventListener("pointercancel", onUp);

      // Only animate while visible
      let visible = true;
      const vis = new IntersectionObserver((entries) => {
        visible = entries.some((e) => e.isIntersecting);
      });
      vis.observe(host);

      const clock = new THREE.Clock();
      const idle = reduce ? 0 : 0.35;
      renderer.setAnimationLoop(() => {
        const dt = Math.min(clock.getDelta(), 0.05);
        if (!visible) return;
        if (!dragging) {
          velocity += (idle - velocity) * Math.min(1, dt * 1.5);
          pivot.rotation.y += velocity * dt;
          pivot.rotation.x += (0.06 - pivot.rotation.x) * Math.min(1, dt * 2);
        }
        renderer.render(scene, camera);
      });

      cleanup = () => {
        renderer.setAnimationLoop(null);
        ro.disconnect();
        vis.disconnect();
        renderer.domElement.removeEventListener("pointerdown", onDown);
        renderer.domElement.removeEventListener("pointermove", onMove);
        renderer.domElement.removeEventListener("pointerup", onUp);
        renderer.domElement.removeEventListener("pointercancel", onUp);
        scene.traverse((obj) => {
          const mesh = obj as Mesh;
          mesh.geometry?.dispose();
          const mats = Array.isArray(mesh.material) ? mesh.material : mesh.material ? [mesh.material] : [];
          for (const m of mats) {
            for (const v of Object.values(m)) if (v && (v as Texture).isTexture) (v as Texture).dispose();
            m.dispose();
          }
        });
        envTex.dispose();
        pmrem.dispose();
        renderer.dispose();
        renderer.domElement.remove();
      };
    })();

    return () => {
      disposed = true;
      cleanup();
    };
  }, [near, src]);

  return (
    <div
      ref={hostRef}
      role="img"
      aria-label={label}
      className={cn("relative", className)}
    >
      {failed && (
        <span className="absolute inset-0 flex items-center justify-center font-display text-6xl italic text-paper/40">
          TDC
        </span>
      )}
    </div>
  );
};

export default TdcObject;
