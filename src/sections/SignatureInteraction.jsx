import { useRef, useState, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, MeshDistortMaterial, Text, Environment, Sparkles } from '@react-three/drei';
import { motion, useScroll, useTransform } from 'framer-motion';
import * as THREE from 'three';

// Interactive morphing geometry that reacts to scroll
function InteractiveMorph({ scrollProgress, isHovered }) {
  const meshRef = useRef();
  const [hovered, setHovered] = useState(false);
  
  // Create morph targets
  const { sphereGeometry, boxGeometry, torusGeometry } = useMemo(() => {
    return {
      sphereGeometry: new THREE.SphereGeometry(1, 64, 64),
      boxGeometry: new THREE.BoxGeometry(1.5, 1.5, 1.5, 32, 32, 32),
      torusGeometry: new THREE.TorusGeometry(1, 0.4, 32, 64)
    };
  }, []);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    
    // Smooth scroll interpolation
    const targetMorph = scrollProgress * 2;
    
    if (meshRef.current) {
      // Rotation based on scroll and mouse
      meshRef.current.rotation.x = time * 0.3 + targetMorph * Math.PI;
      meshRef.current.rotation.y = time * 0.5 + targetMorph * Math.PI * 0.5;
      
      // Scale pulse
      const scale = 1 + Math.sin(time * 2) * 0.1 + (hovered || isHovered ? 0.3 : 0);
      meshRef.current.scale.setScalar(scale);
    }
  });

  // Choose geometry based on scroll progress
  const currentGeometry = scrollProgress < 0.33 
    ? sphereGeometry 
    : scrollProgress < 0.66 
      ? boxGeometry 
      : torusGeometry;

  return (
    <Float speed={3} rotationIntensity={0.5} floatIntensity={1}>
      <mesh
        ref={meshRef}
        geometry={currentGeometry}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
      >
        <MeshDistortMaterial
          color={hovered || isHovered ? "#22d3ee" : "#6366f1"}
          attach="material"
          distort={0.5}
          speed={3}
          roughness={0.1}
          metalness={0.9}
          envMapIntensity={1.5}
        />
      </mesh>
    </Float>
  );
}

// Deterministic pseudo-random function
const pseudoRandom = (seed) => {
  const x = Math.sin(seed) * 10000;
  return x - Math.floor(x);
};

// Particle cluster that reorganizes on scroll
function ParticleCluster({ scrollProgress }) {
  const points = useRef();
  const count = 500;
  
  const { positions, colors } = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const color1 = new THREE.Color("#22d3ee");
    const color2 = new THREE.Color("#ec4899");
    const color3 = new THREE.Color("#6366f1");
    const colorArr = [color1, color2, color3];
    
    for (let i = 0; i < count; i++) {
      const seed = i * 1.618033988749;
      const theta = pseudoRandom(seed) * Math.PI * 2;
      const phi = Math.acos(2 * pseudoRandom(seed + 1) - 1);
      const r = 2 + pseudoRandom(seed + 2) * 2;
      
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = r * Math.cos(phi);
      
      const c = colorArr[i % 3];
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }
    
    return { positions, colors };
  }, []);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    const t = scrollProgress * Math.PI * 2;
    
    if (points.current) {
      const posArray = points.current.geometry.attributes.position.array;
      
      for (let i = 0; i < count; i++) {
        const i3 = i * 3;
        
        // Reorganize based on scroll - from chaos to structure
        const morphFactor = scrollProgress;
        
        // Spiral formation when scrolled
        const angle = i * 0.1 + t;
        const radius = 1 + scrollProgress * 3;
        
        posArray[i3] = THREE.MathUtils.lerp(
          positions[i3],
          Math.cos(angle + i * 0.01) * radius,
          morphFactor * 0.1
        );
        posArray[i3 + 1] = THREE.MathUtils.lerp(
          positions[i3 + 1],
          Math.sin(angle + i * 0.01) * radius,
          morphFactor * 0.1
        );
        posArray[i3 + 2] = THREE.MathUtils.lerp(
          positions[i3 + 2],
          (i / count - 0.5) * 5,
          morphFactor * 0.1
        );
      }
      
      points.current.geometry.attributes.position.needsUpdate = true;
      points.current.rotation.y = time * 0.2;
    }
  });

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-color"
          count={count}
          array={colors}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.05}
        vertexColors
        transparent
        opacity={0.8}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

// Scene component
function SignatureScene({ scrollProgress, isHovered }) {
  return (
    <>
      <ambientLight intensity={0.3} />
      <pointLight position={[5, 5, 5]} intensity={1} color="#22d3ee" />
      <pointLight position={[-5, -5, -5]} intensity={0.8} color="#ec4899" />
      <pointLight position={[0, 5, 0]} intensity={0.5} color="#ffffff" />
      
      <InteractiveMorph scrollProgress={scrollProgress} isHovered={isHovered} />
      <ParticleCluster scrollProgress={scrollProgress} />
      
      <Sparkles
        count={100}
        scale={10}
        size={2}
        speed={0.5}
        color="#22d3ee"
      />
      
      <Environment preset="night" />
    </>
  );
}

// Main Signature Interaction Component
const SignatureInteraction = () => {
  const containerRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });
  
  const scrollProgress = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);
  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);

  return (
    <section id="signature" className="signature-section" ref={containerRef}>
      <motion.div 
        className="signature-content"
        style={{ opacity, y }}
      >
        <div className="signature-header">
          <motion.span 
            className="section-label"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            The WOW Factor
          </motion.span>
          
          <motion.h2 
            className="signature-title"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            Experience True Intelligence
          </motion.h2>
          
          <motion.p 
            className="signature-description"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            Interact with the core of our AI engine. Watch as data transforms 
            into intelligent patterns in real-time.
          </motion.p>
        </div>

        <motion.div 
          className="canvas-container"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          style={{ opacity }}
        >
          <Canvas camera={{ position: [0, 0, 5], fov: 60 }}>
            <SignatureScene scrollProgress={scrollProgress} isHovered={isHovered} />
          </Canvas>
          
          <div className="interaction-hint">
            {isHovered ? "Interacting..." : "Hover to interact"}
          </div>
        </motion.div>

        <div className="feature-list">
          {[
            { title: "Real-time Processing", desc: "Sub-millisecond response" },
            { title: "Adaptive Learning", desc: "Improves with usage" },
            { title: "Neural Networks", desc: "Deep pattern recognition" }
          ].map((feature, index) => (
            <motion.div 
              key={feature.title}
              className="feature-item"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 + index * 0.1 }}
            >
              <div className="feature-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
                </svg>
              </div>
              <div className="feature-text">
                <h4>{feature.title}</h4>
                <p>{feature.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default SignatureInteraction;
