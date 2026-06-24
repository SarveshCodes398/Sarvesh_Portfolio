"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

const TECH_ICONS = [
  { label: "React", color: 0x61DAFB },
  { label: "TS", color: 0x3178C6 },
  { label: "Next", color: 0xFFFFFF },
  { label: "Python", color: 0xFFD43B },
  { label: "Node", color: 0x5FA04E },
  { label: "AI", color: 0x7C3AED },
  { label: "SQL", color: 0x06B6D4 },
  { label: "Git", color: 0xF05032 },
  { label: "Three.js", color: 0xEC4899 },
  { label: "Docker", color: 0x2496ED },
  { label: "Supabase", color: 0x3ECF8E },
  { label: "Figma", color: 0xF24E1E },
];

export default function TechGlobe() {
  const mountRef = useRef<HTMLDivElement>(null);
  const mouseRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    if (!mountRef.current) return;
    const mount = mountRef.current;
    const width = mount.clientWidth;
    const height = mount.clientHeight;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 1000);
    camera.position.z = 5;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);
    mount.appendChild(renderer.domElement);

    // Central glowing sphere
    const sphereGeo = new THREE.SphereGeometry(1.2, 32, 32);
    const sphereMat = new THREE.MeshBasicMaterial({
      color: 0x7C3AED,
      transparent: true,
      opacity: 0.08,
      wireframe: false,
    });
    const sphere = new THREE.Mesh(sphereGeo, sphereMat);
    scene.add(sphere);

    // Wireframe sphere
    const wGeo = new THREE.SphereGeometry(1.2, 16, 16);
    const wMat = new THREE.MeshBasicMaterial({
      color: 0x7C3AED,
      wireframe: true,
      transparent: true,
      opacity: 0.12,
    });
    scene.add(new THREE.Mesh(wGeo, wMat));

    // Orbiting icon spheres
    const iconMeshes: { mesh: THREE.Mesh; phi: number; theta: number; radius: number; speed: number; label: string }[] = [];

    TECH_ICONS.forEach((icon, i) => {
      const phi = Math.acos(-1 + (2 * i) / TECH_ICONS.length);
      const theta = Math.sqrt(TECH_ICONS.length * Math.PI) * phi;
      const radius = 2.4;

      const geo = new THREE.SphereGeometry(0.12, 16, 16);
      const mat = new THREE.MeshBasicMaterial({ color: icon.color });
      const mesh = new THREE.Mesh(geo, mat);

      mesh.position.setFromSphericalCoords(radius, phi, theta);
      scene.add(mesh);

      // Glow ring around each icon
      const ringGeo = new THREE.RingGeometry(0.14, 0.18, 24);
      const ringMat = new THREE.MeshBasicMaterial({
        color: icon.color,
        transparent: true,
        opacity: 0.4,
        side: THREE.DoubleSide,
      });
      const ring = new THREE.Mesh(ringGeo, ringMat);
      ring.position.copy(mesh.position);
      scene.add(ring);

      iconMeshes.push({ mesh, phi, theta, radius, speed: 0.2 + Math.random() * 0.3, label: icon.label });
    });

    // Ambient light
    scene.add(new THREE.AmbientLight(0xffffff, 0.5));
    const pointLight = new THREE.PointLight(0x7C3AED, 2, 10);
    pointLight.position.set(2, 2, 2);
    scene.add(pointLight);

    const onMouseMove = (e: MouseEvent) => {
      mouseRef.current = {
        x: (e.clientX / window.innerWidth - 0.5) * 2,
        y: -(e.clientY / window.innerHeight - 0.5) * 2,
      };
    };
    window.addEventListener("mousemove", onMouseMove);

    const onResize = () => {
      const w = mount.clientWidth;
      const h = mount.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", onResize);

    let t = 0;
    const animate = () => {
      requestAnimationFrame(animate);
      t += 0.005;

      sphere.rotation.y = t;
      scene.rotation.y = t * 0.3 + mouseRef.current.x * 0.3;
      scene.rotation.x = mouseRef.current.y * 0.2;

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("resize", onResize);
      renderer.dispose();
      if (mount.contains(renderer.domElement)) mount.removeChild(renderer.domElement);
    };
  }, []);

  return <div ref={mountRef} className="w-full h-full" />;
}
