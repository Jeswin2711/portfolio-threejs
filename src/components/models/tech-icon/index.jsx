import { Environment, Float, OrbitControls, useGLTF } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import React, { useEffect } from "react";
import * as THREE from "three";

const TechIcon = ({ model }) => {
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

  return (
    <Canvas>
      <Environment preset="city" />
      <Float speed={5.5} floatIntensity={0.9} rotationIntensity={0}>
        <group
          scale={model.scale}
          rotation={model.rotation}
          position={model.position || [0, 0, 0]}
        >
          <primitive object={scene.scene} />
        </group>
      </Float>
      <OrbitControls enableRotate enableZoom={false} />
    </Canvas>
  );
};

export default TechIcon;
