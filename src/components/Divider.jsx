import { motion } from 'framer-motion';

const flowerX = [100, 200, 300, 400, 500];
const angles = [0, 72, 144, 216, 288];

// A vine that draws itself on scroll, with small blossoms popping open along it.
export default function Divider() {
  return (
    <motion.div className="vine" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 1 }} aria-hidden="true">
      <svg viewBox="0 0 600 60" fill="none">
        <motion.path
          d="M0 30 Q75 10 150 30 T300 30 T450 30 T600 30"
          stroke="var(--rose)"
          strokeWidth="1.5"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 2, ease: 'easeOut' }}
        />
        {flowerX.map((x, i) => (
          <motion.g key={x} initial={{ scale: 0, opacity: 0 }} whileInView={{ scale: 1, opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.4 + i * 0.2, duration: 0.5 }} style={{ transformOrigin: `${x}px 30px` }}>
            {angles.map((a) => (
              <ellipse key={a} cx={x} cy={30} rx="6" ry="3" fill={i % 2 ? '#e8c8e8' : 'var(--rose)'} opacity="0.75" transform={`rotate(${a} ${x} 30)`} />
            ))}
            <circle cx={x} cy={30} r="2.5" fill="var(--rose2)" />
          </motion.g>
        ))}
      </svg>
    </motion.div>
  );
}
