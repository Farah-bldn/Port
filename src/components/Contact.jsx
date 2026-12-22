import { useState } from 'react';
import { motion } from 'framer-motion';
import { links } from '../data.js';
import SectionTitle from './SectionTitle.jsx';
import Magnetic from './Magnetic.jsx';

export default function Contact({ t }) {
  const c = t.contact;
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(links.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${links.email}`;
    }
  };

  return (
    <section className="section" id="contact">
      <SectionTitle title={c.title} sub={c.sub} />
      <motion.div className="contact" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
        <p className="contact__mail">{links.email}</p>
        <div className="btns btns--center">
          <Magnetic><a className="btn" href={`mailto:${links.email}`}>{c.mail}</a></Magnetic>
          <Magnetic><button className="btn ghost" onClick={copy}>{copied ? c.copied : c.copy}</button></Magnetic>
          <Magnetic><a className="btn ghost" href={links.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a></Magnetic>
          <Magnetic><a className="btn ghost" href={links.github} target="_blank" rel="noopener noreferrer">GitHub</a></Magnetic>
        </div>
      </motion.div>
    </section>
  );
}
