import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { GraduationCap, Briefcase, MapPin, ChevronDown, ExternalLink } from 'lucide-react';
import { photo } from '../data.js';
import Signature from './Signature.jsx';

const stickers = [
  { e: '🌸', s: 36, style: { top: -20, left: -10 }, r: -10, d: 0 },
  { e: '✨', s: 30, style: { top: 20, right: -15 }, r: 5, d: 1 },
  { e: '💻', s: 28, style: { bottom: -15, left: '15%' }, r: -5, d: 2 },
  { e: '🎓', s: 30, style: { bottom: 10, right: '10%' }, r: 8, d: 0.5 },
  { e: '⭐', s: 26, style: { top: '40%', left: -25 }, r: -15, d: 1.5 },
];

function Reveal({ children, delay = 0, ...rest }) {
  return (
    <motion.div initial={{ opacity: 0, y: 36 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-60px' }} transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }} {...rest}>
      {children}
    </motion.div>
  );
}

// A row that expands to show the missions behind it.
function Row({ r, openIdx, i, setOpen }) {
  const has = r.items.length > 0;
  const open = openIdx === i;
  return (
    <div className={`row ${open ? 'row--open' : ''}`}>
      <button className="row__head" onClick={() => has && setOpen(open ? -1 : i)} disabled={!has}>
        <span className={`logo ${r.logoImg ? 'logo--img' : ''}`} style={r.logoBg ? { background: r.logoBg } : undefined}>
          {r.logoImg ? <img src={r.logoImg} alt={r.org} loading="lazy" /> : r.logo}
        </span>
        <span className="row__txt">
          <b>{r.role}</b>
          <em>{r.org}</em>
          <small>
            {r.place && (<><MapPin size={12} /> {r.place} · </>)}
            {r.date}
          </small>
        </span>
        {has && <ChevronDown size={18} className="row__chev" />}
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.ul initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3 }}>
            {r.items.map((it) => (<li key={it}>{it}</li>))}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function About({ t }) {
  const a = t.about;
  const [openExp, setOpenExp] = useState(0);
  const [openEdu, setOpenEdu] = useState(-1);

  return (
    <section className="section" id="about">
      <Reveal>
        <h2 className="title">{a.title}</h2>
      </Reveal>

      <Reveal>
        <div className="notebook">
          <div className="spiral">{Array.from({ length: 18 }).map((_, i) => (<i key={i} />))}</div>

          <div className="page page--photo">
            <motion.div className="polaroid" whileHover={{ rotate: 0, scale: 1.03 }} initial={{ rotate: -3 }}>
              <span className="washi" />
              <img src={photo} alt="Farah Belaidouni" draggable={false} />
              <p>{a.caption}</p>
            </motion.div>
          </div>

          <div className="page page--text">
            <span className="washi washi--2" />
            <h3 className="hand hand--xl">{a.hi}</h3>
            <p className="hand hand--bio">{a.p1}</p>
            <p className="hand hand--sub">{a.p2}</p>
            <Signature className="signature--right" />
          </div>

          {stickers.map((s) => (
            <span key={s.e} className="sticker" style={{ ...s.style, fontSize: s.s, animationDelay: `${s.d}s`, '--rot': `${s.r}deg` }} aria-hidden="true">{s.e}</span>
          ))}
        </div>
      </Reveal>

      <div className="cards">
        <Reveal delay={0.1}>
          <div className="glass">
            <h4><GraduationCap size={22} /> {a.education}</h4>
            {a.edu.map((r, i) => (<Row key={r.role} r={r} i={i} openIdx={openEdu} setOpen={setOpenEdu} />))}
          </div>
        </Reveal>
        <Reveal delay={0.25}>
          <div className="glass">
            <h4><Briefcase size={22} /> {a.experience}</h4>
            {a.exp.map((r, i) => (<Row key={r.role} r={r} i={i} openIdx={openExp} setOpen={setOpenExp} />))}
            <p className="tap">{a.tap}</p>
          </div>
        </Reveal>
      </div>

      <Reveal delay={0.1}>
        <div className="certs">
          <b>{a.certs}</b>
          {a.certList.map((c) => c.url
            ? (<a key={c.name} className="chip chip--link" href={c.url} target="_blank" rel="noreferrer">{c.name} <ExternalLink size={12} /></a>)
            : (<span key={c.name} className="chip">{c.name}</span>))}
        </div>
      </Reveal>
    </section>
  );
}
