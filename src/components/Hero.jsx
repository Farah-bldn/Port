import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { photo, links } from '../data.js';

const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%&*';

// Types the text letter by letter; each letter flickers through random glyphs before it settles.
function Scramble({ text, start = 300, speed = 35, flicker = 120, onDone, as: Tag = 'span', className }) {
  const [out, setOut] = useState('');
  const doneRef = useRef(onDone);
  doneRef.current = onDone;

  useEffect(() => {
    let alive = true;
    let i = 0;
    let iv, to;
    setOut('');
    const next = () => {
      if (!alive) return;
      if (i >= text.length) {
        setOut(text);
        doneRef.current?.();
        return;
      }
      let ticks = 0;
      const max = Math.max(1, Math.floor(flicker / 40));
      iv = setInterval(() => {
        ticks++;
        if (ticks >= max) {
          clearInterval(iv);
          i++;
          setOut(text.slice(0, i));
          to = setTimeout(next, speed);
        } else {
          const ch = text[i] === ' ' ? ' ' : GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
          setOut(text.slice(0, i) + ch);
        }
      }, 40);
    };
    to = setTimeout(next, start);
    return () => { alive = false; clearInterval(iv); clearTimeout(to); };
  }, [text, start, speed, flicker]);

  return (
    <Tag className={className}>
      {out}
      <i className="caret" />
    </Tag>
  );
}

export default function Hero({ t, onReady }) {
  const h = t.hero;
  const [nameDone, setNameDone] = useState(false);

  useEffect(() => { setNameDone(false); }, [h.name]);
  useEffect(() => { if (nameDone) onReady?.(); }, [nameDone, onReady]);

  // Cursor parallax on the photo.
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 120, damping: 16 });
  const sy = useSpring(my, { stiffness: 120, damping: 16 });
  const rY = useTransform(sx, [-0.5, 0.5], [-16, 16]);
  const rX = useTransform(sy, [-0.5, 0.5], [14, -14]);
  const frame = useRef(null);
  const move = (e) => {
    const r = frame.current.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };
  const leave = () => { mx.set(0); my.set(0); };

  return (
    <section id="hero" className="hero">
      <div className="hero__bg" aria-hidden="true">
        <motion.i className="blob b1" animate={{ x: [0, 40, 0], y: [0, 30, 0] }} transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }} />
        <motion.i className="blob b2" animate={{ x: [0, -50, 0], y: [0, 40, 0] }} transition={{ duration: 17, repeat: Infinity, ease: 'easeInOut' }} />
        <motion.i className="blob b3" animate={{ x: [0, 30, 0], y: [0, -40, 0] }} transition={{ duration: 19, repeat: Infinity, ease: 'easeInOut' }} />
      </div>

      <motion.div className="hero__card" initial={{ opacity: 0, y: 30, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}>
        <div ref={frame} className="hero__photo" onMouseMove={move} onMouseLeave={leave}>
          <motion.img
            src={photo}
            alt={h.alt}
            style={{ rotateX: rX, rotateY: rY, transformPerspective: 700 }}
            initial={{ scale: 0.6, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2, type: 'spring', stiffness: 120, damping: 14 }}
            draggable={false}
          />
        </div>

        <Scramble as="h1" text={h.name} start={500} onDone={() => setNameDone(true)} className="hero__name" />

        {nameDone && (
          <Scramble as="p" text={h.role} start={100} speed={20} flicker={80} className="hero__role" />
        )}

        {nameDone && (
          <motion.div className="hero__btns" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
            <a className="pill-btn pill-btn--rose" href={links.linkedin} target="_blank" rel="noopener noreferrer">{h.cta1} →</a>
            <a className="pill-btn pill-btn--plum" href="#contact">{h.cta2} →</a>
          </motion.div>
        )}
      </motion.div>

      {nameDone && (
        <motion.a href="#about" className="hero__chevron" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }} aria-label="Scroll">
          <motion.span animate={{ y: [0, 10, 0] }} transition={{ repeat: Infinity, duration: 1.6, ease: 'easeInOut' }}>
            <ChevronDown size={32} />
          </motion.span>
        </motion.a>
      )}
    </section>
  );
}
