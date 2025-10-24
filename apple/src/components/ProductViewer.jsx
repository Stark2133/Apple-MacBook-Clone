import React from "react";
import useMacbookStore from "../store";
import clsx from "clsx";
import { Canvas } from "@react-three/fiber";
import { Box, OrbitControls } from "@react-three/drei";
import MacbookModel14 from "./Models/Macbook-14";
function ProductViewer() {
  const { color, scale, setColor, setScale } = useMacbookStore();
  return (
    <section id="product-viewer">
      <h2>Take a closer look</h2>
      <div className="controls">
        <p className="info">Macbook pro 16 in Grey/Silver</p>
        <div className="flex-center gap-5 mt-5">
          <div className="color-control">
            <div
              onClick={() => setColor("#adb5db")}
              className={clsx("bg-neutral-500", color == "#adb5db" && "active")}
            />
            <div
              onClick={() => setColor("#2e2c2e")}
              className={clsx("bg-neutral-900", color == "#2e2c2e" && "active")}
            />
          </div>
          <div className="size-control">
            <div
              onClick={() => setScale(0.06)}
              className={clsx(
                scale == 0.06
                  ? "bg-white text-black"
                  : "bg-transparent text-white"
              )}
            >
              <p>14"</p>
            </div>
            <div
              onClick={() => setScale(0.07)}
              className={clsx(
                scale == 0.08
                  ? "bg-white text-black"
                  : "bg-transparent text-white"
              )}
            >
              <p>16"</p>
            </div>
          </div>
        </div>
      </div>
      <p className="text-white text-4xl">Render Canvas</p>
      <Canvas
        id="canvas"
        camera={{
          position: [0, 2, 5],
          fov: 50,
          near: 0.1,
          far: 100,
        }}
      >
        <ambientLight intensity={1} />
        <directionalLight position={[5, 5, 5]} intensity={1.5} castShadow />

        {/* Thoda soft white fill light opposite direction se */}
        <directionalLight position={[-5, 3, -5]} intensity={0.5} />

        {/* Thoda warm tone ke liye point light niche se */}
        <pointLight position={[0, -2, 2]} intensity={0.3} color="#ffd6a5" />
        <MacbookModel14 scale={scale} position={[0, 0, 0]} color={color}/>

        <OrbitControls
          enableZoom={false}
          enablePan={false}
          autoRotate
          autoRotateSpeed={2}
          maxPolarAngle={Math.PI / 2}
          minPolarAngle={Math.PI / 3}
        />
      </Canvas>
    </section>
  );
}
export default ProductViewer;
