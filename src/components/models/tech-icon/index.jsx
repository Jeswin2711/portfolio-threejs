import { Environment, Float, OrbitControls, useGLTF } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import React, { useEffect } from "react";
import * as THREE from "three";

import CanvasLoader from "../../CanvasLoader";
import { Suspense } from "react";

const Model = ({ model }) => {
  const scene = useGLTF(model.modelPath);

  useEffect(() => {
    scene.scene.traverse((child) => {
      if (child.isMesh && child.name === "Object_5") {
        child.material = new THREE.MeshStandardMaterial({
          emissive: "#ffffff",
          emissiveIntensity: 3,
          toneMapped: false,
        });
      }
    });
  }, [scene]);

  return <primitive object={scene.scene} />;
};

const TechIcon = ({ model }) => {

  return (
    <Canvas>
      <Suspense fallback={<CanvasLoader />}>
        <Environment preset="city" />
        <Float speed={5.5} floatIntensity={0.9} rotationIntensity={0}>
          <group
            scale={model.scale}
            rotation={model.rotation}
            position={model.position || [0, 0, 0]}
          >
            <Model model={model} />
          </group>
        </Float>
        <OrbitControls enableRotate enableZoom={false} />
      </Suspense>
    </Canvas>
  );
};

export default TechIcon;
