import { useRef, useMemo, useState, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Sphere, Float, MeshDistortMaterial, Points, PointMaterial } from '@react-three/drei';
import { motion, useScroll, useTransform } from 'framer-motion';
import * as THREE from 'three';
import HeroExpericence from '../component/HeroModel/HeroExpericence';

// Particle system for raw data visualization
function DataParticles({ count = 2000, scrollProgress }) {
  const points = useRef();
  const [positions] = useState(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const r = 2 + Math.random() * 2;
      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      pos[i * 3 + 2] = r * Math.cos(phi);
    }
    return pos;
  });

  const colors = useMemo(() => {
    const cols = new Float32Array(count * 3);
    const color1 = new THREE.Color('#22d3ee');
    const color2 = new THREE.Color('#6366f1');
    const color3 = new THREE.Color('#ec4899');
    const colorsArr = [color1, color2, color3];
    
    for (let i = 0; i < count; i++) {
      const colorIndex = (i % 3);
      const c = colorsArr[colorIndex];
      cols[i * 3] = c.r;
      cols[i * 3 + 1] = c.g;
      cols[i * 3 + 2] = c.b;
    }
    return cols;
  }, [count]);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    const scrollVal = scrollProgress.get();
    const t = scrollVal * Math.PI * 2;
    
    points.current.rotation.x = time * 0.1 + t * 0.5;
    points.current.rotation.y = time * 0.15 + t * 0.3;
    
    const posArray = points.current.geometry.attributes.position.array;
    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      const originalX = positions[i3];
      const originalY = positions[i3 + 1];
      const originalZ = positions[i3 + 2];
      
      const morphFactor = Math.sin(t + i * 0.01) * 0.5 + 0.5;
      posArray[i3] = THREE.MathUtils.lerp(originalX, (i % 20 - 10) * 0.3, morphFactor * scrollVal);
      posArray[i3 + 1] = THREE.MathUtils.lerp(originalY, (Math.floor(i / 20) - 50) * 0.3, morphFactor * scrollVal);
      posArray[i3 + 2] = THREE.MathUtils.lerp(originalZ, Math.sin(i * 0.1) * 2, morphFactor * scrollVal);
    }
    points.current.geometry.attributes.position.needsUpdate = true;
  });

  return (
    <Points ref={points} positions={positions} colors={colors} stride={3} frustumCulled={false}>
      <PointMaterial
        transparent
        vertexColors
        size={0.03}
        sizeAttenuation={true}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </Points>
  );
}

function MorphingSphere({ scrollProgress }) {
  const meshRef = useRef();
  const [hovered, setHovered] = useState(false);
  
  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    meshRef.current.rotation.x = time * 0.2;
    meshRef.current.rotation.y = time * 0.3;
    const scrollVal = scrollProgress.get();
    const scale = 1 + scrollVal * 0.5;
    meshRef.current.scale.setScalar(THREE.MathUtils.lerp(1, scale, 0.1));
  });

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
      <Sphere
        ref={meshRef}
        args={[1, 64, 64]}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
        scale={1.2}
      >
        <MeshDistortMaterial
          color={hovered ? "#22d3ee" : "#6366f1"}
          attach="material"
          distort={hovered ? 0.6 : 0.4}
          speed={2}
          roughness={0.2}
          metalness={0.8}
          envMapIntensity={1}
        />
      </Sphere>
    </Float>
  );
}

function Scene({ scrollProgress }) {
  return (
    <>
      <ambientLight intensity={0.5} />
      <pointLight position={[10, 10, 10]} intensity={1} color="#22d3ee" />
      <pointLight position={[-10, -10, -10]} intensity={0.5} color="#ec4899" />
      <DataParticles count={3000} scrollProgress={scrollProgress} />
      <MorphingSphere scrollProgress={scrollProgress} />
      <OrbitControls enableZoom={false} enablePan={false} />
    </>
  );
}

const Hero = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll();
  const scrollProgress = useTransform(scrollYProgress, [0, 1], [0, 1]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 0.3 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
    }
  };

  return (
    <section id="hero" className="hero-section" ref={containerRef}>
      {/* 3D Canvas Background */}
      <div className="hero-canvas">
        <Canvas camera={{ position: [0, 0, 5], fov: 75 }}>
          <Scene scrollProgress={scrollProgress} />
        </Canvas>
      </div>

      {/* Gradient overlays */}
      <div className="hero-gradient hero-gradient-1" />
      <div className="hero-gradient hero-gradient-2" />

      {/* Main Hero Content */}
      <div className="hero-center-container">
        <motion.div 
          className="hero-content-centered py-32 px-6 md:px-12 lg:px-24"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div className="hero-badge" variants={itemVariants}>
            <span className="badge-dot" />
            <span>AI-Powered Intelligence</span>
          </motion.div>

          <motion.h1 className="hero-title" variants={itemVariants}>
            <span className="title-line">Transform Data</span>
            <span className="title-line title-gradient">Into Intelligence</span>
          </motion.h1>

          <motion.p className="hero-subtitle" variants={itemVariants}>
            From raw data to actionable insights. Xai turns your information 
            into structured intelligence that drives decisions.
          </motion.p>

          <motion.div className="hero-cta" variants={itemVariants}>
            <button className="cta-primary">
              <span>Start Free Trial</span>
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M4 10H16M16 10L11 5M16 10L11 15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
            <button className="cta-secondary">
              <span>Watch Demo</span>
            </button>
          </motion.div>

          <motion.div className="hero-stats" variants={itemVariants}>
            <div className="stat">
              <span className="stat-value">10TB+</span>
              <span className="stat-label">Data Processed</span>
            </div>
            <div className="stat-divider" />
            <div className="stat">
              <span className="stat-value">99.9%</span>
              <span className="stat-label">Accuracy</span>
            </div>
            <div className="stat-divider" />
            <div className="stat">
              <span className="stat-value">50ms</span>
              <span className="stat-label">Response Time</span>
            </div>
          </motion.div>
        </motion.div>

      </div>

      {/* Scroll indicator - Bottom */}
      <motion.div 
        className="scroll-indicator"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      >
        <span>Scroll to explore</span>
        <div className="scroll-arrow">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path d="M12 5V19M12 19L5 12M12 19L19 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
