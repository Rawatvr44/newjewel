import React, { useEffect, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, useGLTF, Environment } from "@react-three/drei";
import { useSpring, animated } from "@react-spring/three";

function Ring({ slide, isMobile }) {
  const { scene } = useGLTF("/ring.glb");

  // Fix materials
  scene.traverse((child) => {
    if (child.isMesh && child.material) {
      child.material.transparent = false;
      child.material.opacity = 1;
      child.material.depthWrite = true;
      child.material.depthTest = true;
    }
  });

  // ROTATION (same for desktop + mobile)
  const { rotation } = useSpring({
    rotation:
      slide === 0
        ? [0, -Math.PI / 2, 0] // LEFT VIEW
        : slide === 1
        ? [Math.PI / 2, 0, 0] // TOP VIEW
        : [0, Math.PI / 2, 0], // RIGHT VIEW

    config: { mass: 1, tension: 180, friction: 28 },
  });

  // POSITION (Desktop = X axis) (Mobile = Y axis)
  const { position } = useSpring({
    position: isMobile
      ? slide === 0
        ? [0, 2, 0] // TOP
        : slide === 1
        ? [0, 0, 0] // CENTER
        : [0, -2, 0] // BOTTOM
      : slide === 0
      ? [-4, 0, 0] // LEFT
      : slide === 1
      ? [0, 0, 0] // CENTER
      : [4, 0, 0], // RIGHT

    config: { mass: 1, tension: 180, friction: 28 },
  });

  return (
    <animated.group rotation={rotation} position={position} scale={2}>
      <primitive object={scene} />
    </animated.group>
  );
}

export default function RingModel({ slide }) {
  const [isMobile, setIsMobile] = useState(false);

  // Detect mobile screen width
  useEffect(() => {
    const checkScreen = () => setIsMobile(window.innerWidth <= 600);
    checkScreen();
    window.addEventListener("resize", checkScreen);
    return () => window.removeEventListener("resize", checkScreen);
  }, []);

  return (
    <Canvas className="canvas-full">
      <ambientLight intensity={1} />
      <directionalLight position={[5, 5, 5]} intensity={4} />

      <Environment preset="studio" />

      <Ring slide={slide} isMobile={isMobile} />

      <OrbitControls enableZoom={false} enablePan={false} />
    </Canvas>
  );
}
