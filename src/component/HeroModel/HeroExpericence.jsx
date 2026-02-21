import React from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
// import { useMediaQuery } from "react-responsive";
import { Psx_laptop } from "./Psx_laptop";

const HeroExpericence = () => {
  // const isMobile = useMediaQuery({ query: "(max-width: 768px)" });

  return (
    <div style={{ width: "100%", height: "400px" }}>
      <Canvas camera={{ position: [0, 0, 8], fov: 45 }}>
        {/* Lights */}
        <ambientLight intensity={0.4} />
        <directionalLight position={[5, 5, 5]} intensity={1} />

        {/* Controls */}
        <OrbitControls
          enablePan={false}
          enableZoom={false}
          minPolarAngle={Math.PI / 5}
          maxPolarAngle={Math.PI / 2}
        />

        {/* Model Group */}
        <group
          position={[0, -1, 0]}
          rotation={[0, -Math.PI / 4, 0]}
        >
          <Psx_laptop />
        </group>
      </Canvas>
    </div>
  );
};

export default HeroExpericence;