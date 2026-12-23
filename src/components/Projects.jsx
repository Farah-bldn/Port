import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Play, X } from 'lucide-react';
import { skillAliases } from '../data.js';

const BASE = import.meta.env.BASE_URL;
const src = (p) => `${BASE}${p.img}`;

function Cover({ p, className }) {
  if (p.img) return <img className={`${className} ${p.contain ? 'img--contain' : ''}`} src={src(p)} alt={p.title} loading="lazy" draggable={false} />;
  return <div className={`${className} cover-fallback`}><span>{p.icon}</span></div>;
}

// Featured cards (every third) are wide and horizontal, the others are compact.
function Card({ p, i, t, onOpen }) {
  const featured = i % 3 === 0;
  const stack = featured ? p.stack : p.stack.slice(0, 4);
  return (
    <motion.div
      layout
      className={featured ? 'span2' : ''}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, delay: (i % 3) * 0.1, ease: 'easeOut' }}
    >
      <article className={`pcard glass ${featured ? 'pcard--wide' : ''}`} onClick={() => onOpen(p)}>
        <div className="pcard__media">
          <Cover p={p} className="pcard__img" />
          <span className="status">{p.status}</span>
        </div>
        <div className="pcard__body">
          <h3>{p.title}</h3>
          <p>{p.short}</p>
          <div className="chips">{stack.map((x) => (<span key={x} className="chip chip--sm">{x}</span>))}</div>
          <div className="pcard__foot">
            {p.link && (
              <a href={p.link} target="_blank" rel="noopener noreferrer" onClick={(e) => e.stopPropagation()}>
                <ExternalLink size={14} /> {t.projects.code}
              </a>
            )}
            <button>{t.projects.more} →</button>
          </div>
        </div>
      </article>
    </motion.div>
  );
}

function Modal({ p, t, onClose }) {
  useEffect(() => {
    const esc = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', esc);
    document.body.style.overflow = 'hidden';
    return () => { window.removeEventListener('keydown', esc); document.body.style.overflow = ''; };
  }, [onClose]);

  return (
    <motion.div className="modal" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
      <motion.div className="modal__box" initial={{ y: 40, scale: 0.94 }} animate={{ y: 0, scale: 1 }} exit={{ y: 40, scale: 0.94 }} onClick={(e) => e.stopPropagation()}>
        <button className="modal__x" onClick={onClose} aria-label="Close"><X size={18} /></button>
        <Cover p={p} className="modal__img" />
        <div className="modal__body">
          <span className="status status--inline">{p.status}</span>
          <h3>{p.title}</h3>
          <p>{p.long}</p>
          <div className="chips">{p.stack.map((x) => (<span key={x} className="chip">{x}</span>))}</div>
          {p.diagram && (
            <figure className="diagram">
              <figcaption>{t.projects.diagram}</figcaption>
              <img src={`${BASE}${p.diagram}`} alt={`${p.title} - ${t.projects.diagram}`} loading="lazy" draggable={false} />
            </figure>
          )}
          <div className="modal__actions">
            {p.link && (
              <a className="pill-btn pill-btn--rose" href={p.link} target="_blank" rel="noopener noreferrer">
                <ExternalLink size={14} /> {t.projects.code}
              </a>
            )}
            {p.video && (
              <a className="pill-btn pill-btn--plum" href={p.video} target="_blank" rel="noopener noreferrer">
                <Play size={14} /> {t.projects.video}
              </a>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Projects({ t, filter, setFilter }) {
  const [open, setOpen] = useState(null);
  const wanted = filter ? [filter, ...(skillAliases[filter] || [])].map((x) => x.toLowerCase()) : null;
  const items = t.projects.items.filter((p) => !wanted || p.stack.some((x) => wanted.includes(x.toLowerCase())));

  return (
    <section className="projects" id="projects">
      <div className="section">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <h2 className="title">{t.projects.title}</h2>
          <p className="hand">{t.projects.sub}</p>
        </motion.div>

        <AnimatePresence>
          {filter && (
            <motion.div className="filterbar" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}>
              <span>{t.skills.filter} : <b>{filter}</b></span>
              <button onClick={() => setFilter(null)}>{t.skills.clear} ✕</button>
            </motion.div>
          )}
        </AnimatePresence>

        {items.length === 0 && <p className="empty">{t.projects.none}</p>}
        <motion.div layout className="pgrid">
          {items.map((p, i) => (<Card key={p.id} p={p} i={i} t={t} onOpen={setOpen} />))}
        </motion.div>
      </div>

      <AnimatePresence>{open && <Modal p={open} t={t} onClose={() => setOpen(null)} />}</AnimatePresence>
    </section>
  );
}
