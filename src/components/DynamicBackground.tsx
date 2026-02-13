import { motion } from 'framer-motion';

export const DynamicBackground = () => {
  return (
    <div className="dynamic-background">
      <div className="bg-gradient" />
      <div className="bg-grid" />
      <div className="bg-particles">
        {[...Array(12)].map((_, i) => (
          <motion.div
            key={i}
            className="particle"
            animate={{
              scale: [1, 1.2, 0.8, 1.1, 1],
              opacity: [0.3, 0.5, 0.2, 0.4, 0.3],
            }}
            transition={{
              duration: 15 + Math.random() * 10,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: Math.random() * 5,
            }}
          />
        ))}
      </div>
      <div className="bg-wave" />
    </div>
  );
};
