import { Environment, OrbitControls, useGLTF } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import React, { useEffect, useRef } from "react";
import { useMediaQuery } from "react-responsive";
import { RoomModel } from "../Room";
import HeroLights from "../hero-lights";
import Particles from "../particles";
import { ManInSuit } from "../../models/ManInSuit";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ArtAndAbstract } from "../../models/ArtAndAbstract";

const AnimatedMan = ({ isMobile }) => {
  const groupRef = useRef(null);

  useGSAP(() => {
    gsap.to(groupRef.current.rotation, {
      y: "-=" + Math.PI / 1.8,
      duration: 2,
      delay: 1,
      ease: "power2.inOut",
    });
  });

  return (
    <group
      ref={groupRef}
      scale={isMobile ? 0.7 : 9}
      position={[-1.5, -0.5, 0]}
      rotation={[0, -Math.PI / 4, 0]}
    >
      <ManInSuit />
    </group>
  );
};

const HeroExperience = () => {
  const isTablet = useMediaQuery({
    query: "(max-width : 1024px)",
  });
  const isMobile = useMediaQuery({
    query: "(max-width : 768px)",
  });
  const scene = useGLTF("/models/neon_stage.glb");

  return (
    <Canvas
      camera={{
        position: [0, 1, 5],
        fov: 45,
      }}
    >
      <Particles count={1000} />
      <Environment preset="night" />
      <OrbitControls
        enablePan={false}
        enableZoom={false}
        maxDistance={20}
        minDistance={5}
        minPolarAngle={Math.PI / 5}
        maxPolarAngle={Math.PI / 2}
        autoRotate={true}
        autoRotateSpeed={0.5}
      />
      <group scale={1}>
        <primitive object={scene.scene} />
      </group>
    </Canvas>
  );
};

export default HeroExperience;
