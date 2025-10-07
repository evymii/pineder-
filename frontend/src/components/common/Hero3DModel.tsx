import { motion } from "framer-motion";
import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import { useTheme } from "../../core/contexts/ThemeContext";
import { Model3D } from "./Model3D";

export const Hero3DModel = () => {
  const { colors } = useTheme();

  return (
    <motion.div
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8, delay: 0.3 }}
      className="relative w-full h-full"
    >
      {/* 3D Model - Only visible on large desktop screens (lg and up) */}
      <div className="relative z-10 w-full h-full">
        {/* Large Desktop Layout - Full size model only */}
        <div className="hidden lg:block">
          <div className="w-full h-[500px] md:h-[550px] lg:h-[600px] xl:h-[650px]">
            <Canvas
              camera={{ position: [0, 0, 5], fov: 75 }}
              gl={{
                antialias: true,
                alpha: true,
                powerPreference: "high-performance",
                stencil: false,
                depth: true,
              }}
              style={{
                background: "transparent",
                borderRadius: "12px",
                width: "100%",
                height: "100%",
              }}
              onWheel={(e) => {
                if (!e.ctrlKey) {
                  e.stopPropagation();
                }
              }}
            >
              <ambientLight intensity={0.8} />
              <directionalLight position={[10, 10, 5]} intensity={1.2} />
              <directionalLight position={[-10, -10, -5]} intensity={0.8} />
              <pointLight position={[0, 10, 0]} intensity={0.5} />
              <pointLight position={[0, -10, 0]} intensity={0.3} />

              <Model3D />
              <OrbitControls
                enableZoom={false}
                enablePan={false}
                enableRotate={true}
                maxDistance={15}
                minDistance={2}
                zoomSpeed={0.5}
                enableDamping={true}
                dampingFactor={0.05}
              />
            </Canvas>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
