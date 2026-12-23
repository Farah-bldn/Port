import { useCallback, useEffect, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { i18n } from './data.js';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import About from './components/About.jsx';
import Projects from './components/Projects.jsx';
import Skills from './components/Skills.jsx';
import Footer from './components/Footer.jsx';
import Divider from './components/Divider.jsx';
import CursorGlow from './components/CursorGlow.jsx';

export default function App() {
  const [lang, setLang] = useState(() => localStorage.getItem('lang') || 'fr');
  const [dark, setDark] = useState(() => localStorage.getItem('theme') === 'dark');
  const [rigor, setRigor] = useState(() => localStorage.getItem('mode') === 'rigor');
  const [filter, setFilter] = useState(null);
  const [ready, setReady] = useState(false);
  const t = i18n[lang];
  const onReady = useCallback(() => setReady(true), []);

  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });

  useEffect(() => {
    document.documentElement.lang = lang;
    localStorage.setItem('lang', lang);
  }, [lang]);

  useEffect(() => {
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
    localStorage.setItem('theme', dark ? 'dark' : 'light');
  }, [dark]);

  useEffect(() => {
    document.documentElement.dataset.mode = rigor ? 'rigor' : 'soft';
    localStorage.setItem('mode', rigor ? 'rigor' : 'soft');
  }, [rigor]);

  return (
    <>
      <motion.div className="progress" style={{ scaleX: progress }} />
      <CursorGlow />
      <Navbar t={t} lang={lang} setLang={setLang} dark={dark} setDark={setDark} rigor={rigor} setRigor={setRigor} visible={ready} />
      <main>
        <Hero t={t} onReady={onReady} />
        <Divider />
        <About t={t} />
        <Divider />
        <Projects t={t} filter={filter} setFilter={setFilter} />
        <Divider />
        <Skills t={t} filter={filter} setFilter={setFilter} />
      </main>
      <Footer t={t} />
    </>
  );
}
