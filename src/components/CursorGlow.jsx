import { useEffect } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

// Soft rose halo that follows the cursor (disabled on touch devices).
export default function CursorGlow() {
  const x = useMotionValue(-400);
  const y = useMotionValue(-400);
  const sx = useSpring(x, { stiffness: 120, damping: 20 });
  const sy = useSpring(y, { stiffness: 120, damping: 20 });

  useEffect(() => {
    if (window.matchMedia('(hover: none)').matches) return;
    const move = (e) => {
      x.set(e.clientX);
      y.set(e.clientY);
    };
    window.addEventListener('mousemove', move);
    return () => window.removeEventListener('mousemove', move);
  }, [x, y]);

  return <motion.div className="glow" style={{ x: sx, y: sy }} />;
}
