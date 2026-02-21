import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Register GSAP plugin
gsap.registerPlugin(ScrollTrigger);

const stages = [
  {
    id: 1,
    title: "Ingest Data",
    description: "Connect your data sources seamlessly. Xai supports APIs, databases, files, and real-time streams.",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="stage-icon">
        <path d="M8 12h32M8 24h32M8 36h20" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        <circle cx="38" cy="36" r="6" stroke="currentColor" strokeWidth="2"/>
        <path d="M35 36l2 2 4-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    color: "#22d3ee"
  },
  {
    id: 2,
    title: "Analyze with AI",
    description: "Our neural networks process and understand your data patterns, correlations, and anomalies.",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="stage-icon">
        <circle cx="24" cy="24" r="8" stroke="currentColor" strokeWidth="2"/>
        <circle cx="24" cy="24" r="14" stroke="currentColor" strokeWidth="2" strokeDasharray="4 4"/>
        <path d="M24 4v8M24 36v8M4 24h8M36 24h8" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
      </svg>
    ),
    color: "#6366f1"
  },
  {
    id: 3,
    title: "Generate Insight",
    description: "Receive actionable intelligence with visualizations, predictions, and automated recommendations.",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="stage-icon">
        <path d="M8 36l10-10 6 6 12-12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M32 28h8v8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    color: "#ec4899"
  }
];

const StageCard = ({ stage, index, isActive }) => {
  return (
    <motion.div 
      className={`stage-card ${isActive ? 'active' : ''}`}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, delay: index * 0.2, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="stage-number" style={{ color: stage.color }}>
        0{stage.id}
      </div>
      
      <div className="stage-icon-wrapper" style={{ background: `${stage.color}15`, color: stage.color }}>
        {stage.icon}
      </div>
      
      <h3 className="stage-title">{stage.title}</h3>
      <p className="stage-description">{stage.description}</p>
      
      <div className="stage-connector">
        <div className="connector-line" style={{ background: `linear-gradient(90deg, ${stage.color}, transparent)` }} />
      </div>
    </motion.div>
  );
};

const FlowAnimation = () => {
  const containerRef = useRef(null);
  
  return (
    <div className="flow-animation" ref={containerRef}>
      <svg viewBox="0 0 400 100" className="flow-svg">
        <defs>
          <linearGradient id="flowGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#22d3ee" />
            <stop offset="50%" stopColor="#6366f1" />
            <stop offset="100%" stopColor="#ec4899" />
          </linearGradient>
        </defs>
        
        {/* Animated flow line */}
        <motion.path
          d="M 50 50 Q 150 20, 200 50 T 350 50"
          fill="none"
          stroke="url(#flowGradient)"
          strokeWidth="2"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 2, ease: "easeInOut" }}
        />
        
        {/* Flowing particles */}
        {[0, 1, 2].map((i) => (
          <motion.circle
            key={i}
            r="4"
            fill="#fff"
            initial={{ cx: 50, cy: 50 }}
            animate={{ 
              cx: [50, 150, 200, 350],
              cy: [50, 20, 50, 50]
            }}
            transition={{ 
              duration: 3, 
              repeat: Infinity, 
              delay: i * 1,
              ease: "linear"
            }}
          />
        ))}
      </svg>
    </div>
  );
};

const InsightFlow = () => {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });

  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

  return (
    <section id="insight-flow" className="insight-flow-section" ref={sectionRef}>
      <motion.div 
        className="section-background"
        style={{ y: backgroundY }}
      />
      
      <div className="section-header">
        <motion.span 
          className="section-label"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          How It Works
        </motion.span>
        
        <motion.h2 
          className="section-title"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
        >
          From Data to Intelligence
        </motion.h2>
        
        <motion.p 
          className="section-subtitle"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          A seamless journey of transformation powered by advanced AI
        </motion.p>
      </div>

      <motion.div 
        className="stages-container"
        style={{ opacity }}
      >
        {stages.map((stage, index) => (
          <StageCard 
            key={stage.id} 
            stage={stage} 
            index={index}
            isActive={true}
          />
        ))}
      </motion.div>
      
      <FlowAnimation />

      <div className="scroll-indicator">
        <motion.div 
          className="scroll-line"
          style={{ scaleY: scrollYProgress }}
        />
      </div>
    </section>
  );
};

export default InsightFlow;
