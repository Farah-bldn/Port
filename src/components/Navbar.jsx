import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Globe, Moon, Sun, Flower2, Sigma } from 'lucide-react';
import { photo } from '../data.js';

const ids = ['hero', 'about', 'projects', 'skills', 'contact'];

export default function Navbar({ t, lang, setLang, dark, setDark, rigor, setRigor, visible }) {
  const [active, setActive] = useState('hero');
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 50);
      let cur = 'hero';
      ids.forEach((id) => {
        const el = document.getElementById(id);
        if (el && window.scrollY >= el.offsetTop - 240) cur = id;
      });
      setActive(cur);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const go = (id) => {
    setOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <motion.nav className={`nav ${scrolled ? 'nav--solid' : ''}`} initial={false} animate={{ y: visible ? 0 : -90, opacity: visible ? 1 : 0 }} transition={{ type: 'spring', stiffness: 110, damping: 18 }}>
        <div className="nav__in">
          <button className="nav__brand" onClick={() => go('hero')}>
            <img src={photo} alt="" />
            Farah
          </button>

          <div className="nav__links">
            {ids.map((id) => (
              <button key={id} onClick={() => go(id)} className={active === id ? 'active' : ''}>
                {t.nav[id === 'hero' ? 'home' : id]}
                {active === id && <motion.i layoutId="nav-underline" className="nav__line" />}
              </button>
            ))}
            <button className="chip-btn" onClick={() => setRigor(!rigor)} title={t.nav.modeTip} aria-pressed={rigor}>
              {rigor ? <Flower2 size={13} /> : <Sigma size={13} />} {rigor ? t.nav.modeSoft : t.nav.modeRigor}
            </button>
            <button className="chip-btn" onClick={() => setLang(lang === 'fr' ? 'en' : 'fr')}>
              <Globe size={12} /> {lang === 'fr' ? 'EN' : 'FR'}
            </button>
            <button className="chip-btn" onClick={() => setDark(!dark)} aria-label="Theme">
              {dark ? <Sun size={14} /> : <Moon size={14} />}
            </button>
          </div>

          <button className="nav__burger" onClick={() => setOpen(!open)} aria-label="Menu">
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </motion.nav>

      <AnimatePresence>
        {open && (
          <motion.div className="mobile-menu" initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}>
            {ids.map((id) => (
              <button key={id} onClick={() => go(id)} className={active === id ? 'active' : ''}>
                {t.nav[id === 'hero' ? 'home' : id]}
              </button>
            ))}
            <button className="chip-btn" onClick={() => setRigor(!rigor)}>
              {rigor ? <Flower2 size={16} /> : <Sigma size={16} />} {rigor ? t.nav.modeSoft : t.nav.modeRigor}
            </button>
            <button className="chip-btn" onClick={() => setLang(lang === 'fr' ? 'en' : 'fr')}>
              <Globe size={16} /> {lang === 'fr' ? 'English' : 'Français'}
            </button>
            <button className="chip-btn" onClick={() => setDark(!dark)}>
              {dark ? <Sun size={16} /> : <Moon size={16} />}
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
