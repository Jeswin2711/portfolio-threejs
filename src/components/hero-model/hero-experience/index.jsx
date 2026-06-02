import { Environment, OrbitControls, useGLTF } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import React, { useEffect, useRef } from "react";
import { useMediaQuery } from "react-responsive";
import Particles from "../particles";
import { Suspense } from "react";
import CanvasLoader from "../../CanvasLoader";

const StageModel = () => {
  const scene = useGLTF("/models/neon_stage.glb");
  return (
    <group scale={1}>
      <primitive object={scene.scene} />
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

  return (
    <Canvas
      camera={{
        position: [0, 1, 5],
        fov: 45,
      }}
    >
      <Suspense fallback={<CanvasLoader />}>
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
        <StageModel />
      </Suspense>
    </Canvas>
  );
};

export default HeroExperience;
