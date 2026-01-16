"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

export function WaveBackground() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const container = containerRef.current;

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x020617, 0.002);

    const camera = new THREE.PerspectiveCamera(
      75,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    camera.position.set(0, 30, 80);
    camera.lookAt(0, 0, 0);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    const WAVE_SIZE = 200;
    const WAVE_SEGMENTS = 100;

    const particleGeometry = new THREE.BufferGeometry();
    const particleCount = WAVE_SEGMENTS * WAVE_SEGMENTS;
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);

    const color1 = new THREE.Color(0x0f766e);
    const color2 = new THREE.Color(0x2dd4bf);

    for (let i = 0; i < WAVE_SEGMENTS; i++) {
      for (let j = 0; j < WAVE_SEGMENTS; j++) {
        const index = i * WAVE_SEGMENTS + j;
        const x = (i / WAVE_SEGMENTS - 0.5) * WAVE_SIZE;
        const z = (j / WAVE_SEGMENTS - 0.5) * WAVE_SIZE;
        const y = 0;

        positions[index * 3] = x;
        positions[index * 3 + 1] = y;
        positions[index * 3 + 2] = z;

        const mixedColor = color1.clone().lerp(color2, (x + WAVE_SIZE / 2) / WAVE_SIZE);
        colors[index * 3] = mixedColor.r;
        colors[index * 3 + 1] = mixedColor.g;
        colors[index * 3 + 2] = mixedColor.b;
      }
    }

    particleGeometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    particleGeometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));

    const particleMaterial = new THREE.PointsMaterial({
      size: 0.6,
      vertexColors: true,
      transparent: true,
      opacity: 0.8,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    const waveSystem = new THREE.Points(particleGeometry, particleMaterial);
    scene.add(waveSystem);

    const RAIN_COUNT = 300;
    const rainGeometry = new THREE.BufferGeometry();
    const rainPositions = new Float32Array(RAIN_COUNT * 3);
    const rainVelocities: number[] = [];

    for (let i = 0; i < RAIN_COUNT; i++) {
      rainPositions[i * 3] = (Math.random() - 0.5) * WAVE_SIZE;
      rainPositions[i * 3 + 1] = Math.random() * 100 + 20;
      rainPositions[i * 3 + 2] = (Math.random() - 0.5) * WAVE_SIZE;
      rainVelocities.push(0.5 + Math.random() * 0.5);
    }

    rainGeometry.setAttribute("position", new THREE.BufferAttribute(rainPositions, 3));
    const rainMaterial = new THREE.PointsMaterial({
      color: 0xaaddff,
      size: 0.4,
      transparent: true,
      opacity: 0.6,
      blending: THREE.AdditiveBlending,
    });
    const rainSystem = new THREE.Points(rainGeometry, rainMaterial);
    scene.add(rainSystem);

    interface Spark {
      x: number;
      y: number;
      z: number;
      vx: number;
      vy: number;
      vz: number;
      life: number;
      decay: number;
    }

    const sparks: Spark[] = [];

    function createCircleTexture() {
      const canvas = document.createElement("canvas");
      canvas.width = 32;
      canvas.height = 32;
      const context = canvas.getContext("2d");
      if (!context) return null;
      const gradient = context.createRadialGradient(16, 16, 0, 16, 16, 16);
      gradient.addColorStop(0, "rgba(255,255,255,1)");
      gradient.addColorStop(0.2, "rgba(0,255,255,1)");
      gradient.addColorStop(0.5, "rgba(0,100,255,0.5)");
      gradient.addColorStop(1, "rgba(0,0,0,0)");
      context.fillStyle = gradient;
      context.fillRect(0, 0, 32, 32);
      const texture = new THREE.Texture(canvas);
      texture.needsUpdate = true;
      return texture;
    }

    const sparkMaterial = new THREE.PointsMaterial({
      color: 0x00ffff,
      size: 1.5,
      transparent: true,
      blending: THREE.AdditiveBlending,
      map: createCircleTexture(),
    });

    const sparkSystem = new THREE.Points(new THREE.BufferGeometry(), sparkMaterial);
    scene.add(sparkSystem);

    let time = 0;

    function createSpark(x: number, y: number, z: number) {
      const count = 5 + Math.floor(Math.random() * 5);
      for (let i = 0; i < count; i++) {
        sparks.push({
          x,
          y,
          z,
          vx: (Math.random() - 0.5) * 0.5,
          vy: Math.random() * 0.5 + 0.2,
          vz: (Math.random() - 0.5) * 0.5,
          life: 1.0,
          decay: 0.03 + Math.random() * 0.03,
        });
      }
    }

    function updateSparks() {
      for (let i = sparks.length - 1; i >= 0; i--) {
        sparks[i].life -= sparks[i].decay;
        if (sparks[i].life <= 0) {
          sparks.splice(i, 1);
        } else {
          sparks[i].x += sparks[i].vx;
          sparks[i].y += sparks[i].vy;
          sparks[i].z += sparks[i].vz;
          sparks[i].vy -= 0.02;
        }
      }

      const sparkPositions = new Float32Array(sparks.length * 3);

      sparks.forEach((spark, i) => {
        sparkPositions[i * 3] = spark.x;
        sparkPositions[i * 3 + 1] = spark.y;
        sparkPositions[i * 3 + 2] = spark.z;
      });

      sparkSystem.geometry.dispose();
      sparkSystem.geometry = new THREE.BufferGeometry();
      sparkSystem.geometry.setAttribute(
        "position",
        new THREE.BufferAttribute(sparkPositions, 3)
      );
    }

    function animate() {
      requestAnimationFrame(animate);
      time += 0.015;

      const wavePositions = waveSystem.geometry.attributes.position.array as Float32Array;
      for (let i = 0; i < WAVE_SEGMENTS; i++) {
        for (let j = 0; j < WAVE_SEGMENTS; j++) {
          const index = i * WAVE_SEGMENTS + j;
          const x = wavePositions[index * 3];
          const z = wavePositions[index * 3 + 2];

          const y =
            Math.sin(x * 0.1 + time) * 3 +
            Math.cos(z * 0.08 + time * 1.2) * 3 +
            Math.sin(Math.sqrt(x * x + z * z) * 0.1 - time * 2) * 2;

          wavePositions[index * 3 + 1] = y;
        }
      }
      waveSystem.geometry.attributes.position.needsUpdate = true;
      waveSystem.rotation.y = Math.sin(time * 0.05) * 0.05;

      const rPos = rainSystem.geometry.attributes.position.array as Float32Array;

      for (let i = 0; i < RAIN_COUNT; i++) {
        rPos[i * 3 + 1] -= rainVelocities[i];

        const rx = rPos[i * 3];
        const rz = rPos[i * 3 + 2];

        const waveH =
          Math.sin(rx * 0.1 + time) * 3 +
          Math.cos(rz * 0.08 + time * 1.2) * 3 +
          Math.sin(Math.sqrt(rx * rx + rz * rz) * 0.1 - time * 2) * 2;

        if (rPos[i * 3 + 1] < waveH) {
          rPos[i * 3 + 1] = 60 + Math.random() * 20;
          createSpark(rx, waveH, rz);
        }
      }
      rainSystem.geometry.attributes.position.needsUpdate = true;

      updateSparks();

      renderer.render(scene, camera);
    }

    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener("resize", handleResize);
    animate();

    return () => {
      window.removeEventListener("resize", handleResize);
      container.removeChild(renderer.domElement);
      renderer.dispose();
    };
  }, []);

  return <div ref={containerRef} className="absolute inset-0 z-0" />;
}
