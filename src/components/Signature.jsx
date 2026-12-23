import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

// Name written like a signature: revealed from left to right when it scrolls into view.
export default function Signature({ className = '' }) {
  const ref = useRef(null);
  const seen = useInView(ref, { once: true, amount: 0.5 });
  return (
    <span ref={ref} className={`signature-wrap ${className}`} role="img" aria-label="Farah Belaidouni">
      <motion.span
        className="signature"
        initial={false}
        animate={{ clipPath: seen ? 'inset(-20% -5% -20% 0%)' : 'inset(-20% 100% -20% 0%)' }}
        transition={{ duration: 2.4, ease: 'easeInOut', delay: 0.2 }}
      >
        Farah Belaidouni
      </motion.span>
    </span>
  );
}
