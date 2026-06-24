"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

interface Props {
  color?: number;
  accentColor?: number;
}

export default function FloatingGeometry({ color = 0x7C3AED, accentColor = 0x06B6D4 }: Props) {
  const mountRef = useRef<HTMLDivElement>(null);
  const mouseRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    if (!mountRef.current) return;
    const mount = mountRef.current;
    const width = mount.clientWidth;
    const height = mount.clientHeight;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.z = 4;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);
    mount.appendChild(renderer.domElement);

    // Main icosahedron
    const icoGeo = new THREE.IcosahedronGeometry(1, 1);
    const icoMat = new THREE.MeshPhongMaterial({
      color,
      wireframe: false,
      transparent: true,
      opacity: 0.15,
      shininess: 100,
    });
    const ico = new THREE.Mesh(icoGeo, icoMat);
    scene.add(ico);

    // Wireframe overlay
    const wireMat = new THREE.MeshBasicMaterial({
      color,
      wireframe: true,
      transparent: true,
      opacity: 0.3,
    });
    const wire = new THREE.Mesh(icoGeo, wireMat);
    scene.add(wire);

    // Orbiting small sphere
    const orbitGeo = new THREE.SphereGeometry(0.1, 16, 16);
    const orbitMat = new THREE.MeshBasicMaterial({ color: accentColor });
    const orbitSphere = new THREE.Mesh(orbitGeo, orbitMat);
    scene.add(orbitSphere);

    // Ring
    const ringGeo = new THREE.TorusGeometry(1.8, 0.02, 16, 100);
    const ringMat = new THREE.MeshBasicMaterial({ color: accentColor, transparent: true, opacity: 0.25 });
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.rotation.x = Math.PI / 4;
    scene.add(ring);

    // Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.3);
    scene.add(ambientLight);
    const pointLight1 = new THREE.PointLight(color, 3, 10);
    pointLight1.position.set(2, 2, 2);
    scene.add(pointLight1);
    const pointLight2 = new THREE.PointLight(accentColor, 2, 10);
    pointLight2.position.set(-2, -2, 2);
    scene.add(pointLight2);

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

      ico.rotation.x = t * 0.5 + mouseRef.current.y * 0.3;
      ico.rotation.y = t * 0.7 + mouseRef.current.x * 0.3;
      wire.rotation.x = ico.rotation.x;
      wire.rotation.y = ico.rotation.y;

      // Orbiting sphere
      orbitSphere.position.x = Math.cos(t * 1.5) * 1.8;
      orbitSphere.position.y = Math.sin(t * 1.5) * Math.sin(Math.PI / 4) * 1.8;
      orbitSphere.position.z = Math.sin(t * 1.5) * Math.cos(Math.PI / 4) * 1.8;

      ring.rotation.z = t * 0.2;

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("resize", onResize);
      renderer.dispose();
      if (mount.contains(renderer.domElement)) mount.removeChild(renderer.domElement);
    };
  }, [color, accentColor]);

  return <div ref={mountRef} className="w-full h-full" />;
}
