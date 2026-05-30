import React from "react";

const HeroLights = () => {
  return (
    <>
      <spotLight
        position={[20, 0, 10]}
        angle={1}
        intensity={1000}
        penumbra={0.5}
        color={"white"}
      />
      <spotLight
        position={[20, 10, 10]}
        angle={1}
        intensity={1000}
        penumbra={0.5}
        color={"white"}
      />
    </>
  );
};

export default HeroLights;
