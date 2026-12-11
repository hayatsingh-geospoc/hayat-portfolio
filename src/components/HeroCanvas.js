import React, { useEffect, useRef } from 'react';
import styled from 'styled-components';

const Canvas = styled.canvas`
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
`;

const HeroCanvas = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const THREE = window.THREE;
    const canvas = canvasRef.current;
    if (!THREE || !canvas) return undefined;

    const renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 40);
    camera.position.z = 9;

    const group = new THREE.Group();
    const material = new THREE.MeshBasicMaterial({
      color: 0xe50914,
      wireframe: true,
    });
    const shapes = [
      new THREE.IcosahedronGeometry(1.15, 0),
      new THREE.TorusGeometry(0.85, 0.22, 12, 28),
      new THREE.OctahedronGeometry(0.9, 0),
      new THREE.TorusKnotGeometry(0.55, 0.16, 64, 8),
    ];
    const spots = [
      [-3.4, 1.1, -1],
      [3.2, -0.6, -2],
      [1.2, 2.1, -3],
      [-1.4, -1.8, -1.5],
    ];

    const meshes = shapes.map((geometry, index) => {
      const mesh = new THREE.Mesh(geometry, material);
      const [x, y, z] = spots[index];
      mesh.position.set(x, y, z);
      mesh.userData.speed = 0.004 + index * 0.0015;
      group.add(mesh);
      return mesh;
    });
    scene.add(group);

    let frame = 0;
    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const width = parent.clientWidth;
      const height = parent.clientHeight;
      renderer.setSize(width, height, false);
      camera.aspect = width / Math.max(height, 1);
      camera.updateProjectionMatrix();
    };

    const animate = () => {
      meshes.forEach((mesh) => {
        mesh.rotation.x += mesh.userData.speed;
        mesh.rotation.y += mesh.userData.speed * 1.4;
      });
      group.rotation.y += 0.0012;
      renderer.render(scene, camera);
      frame = requestAnimationFrame(animate);
    };

    resize();
    animate();
    window.addEventListener('resize', resize);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', resize);
      shapes.forEach((geometry) => geometry.dispose());
      material.dispose();
      renderer.dispose();
    };
  }, []);

  return <Canvas ref={canvasRef} />;
};

export default HeroCanvas;
