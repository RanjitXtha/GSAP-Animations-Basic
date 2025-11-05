"use client";
import React, { Suspense, useEffect, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import Loader from "@/components/Loader";
import Keyboard from "@/models/Keyboard";

const Page = () => {
  const [screenScale, setScreenScale] = useState<[number, number, number]>([1, 1, 1]);
  const [screenPosition, setScreenPosition] = useState<[number, number, number]>([0, -2, 0]);
  const [rotation, setRotation] = useState<[number, number, number]>([0, Math.PI / 4, 0]); // ~45°

  useEffect(() => {
    const adjustScreenSize = () => {
      if (window.innerWidth < 768) {
        setScreenScale([0.8, 0.8, 0.8]);
        setScreenPosition([0, -1, 0]);
      } else {
        setScreenScale([1.2, 1.2, 1.2]);
        setScreenPosition([0, -2, 0]);
      }
    };

    adjustScreenSize();
    window.addEventListener("resize", adjustScreenSize);
    return () => window.removeEventListener("resize", adjustScreenSize);
  }, []);

  return (
    <div className="w-full h-screen bg-black text-white flex flex-col items-center justify-center">
      <h1 className="text-xl mb-2">Keyboard Model</h1>
      <section className="w-full h-full relative">
        <Canvas
          className="w-full h-screen bg-transparent"
          camera={{ position: [0, 1, 6], fov: 50, near: 0.1, far: 1000 }}
        >
          <Suspense fallback={<Loader />}>
            {/* Lighting */}
            <ambientLight intensity={0.7} />
            <directionalLight position={[5, 5, 5]} intensity={1.2} />
            <pointLight position={[0, 3, 3]} intensity={1} />
            <spotLight position={[10, 10, 10]} angle={0.3} intensity={0.5} />
            <hemisphereLight intensity={0.3} />

            {/* Model */}
            <Keyboard
              position={screenPosition}
              scale={screenScale}
              rotation={rotation}
            />

            {/* Controls */}
            <OrbitControls enableZoom={true} />
          </Suspense>
        </Canvas>
      </section>
    </div>
  );
};

export default Page;
