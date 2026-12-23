import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, MapPin, ArrowUp, Copy } from 'lucide-react';
import { links, photo } from '../data.js';
import Signature from './Signature.jsx';

// Brand icons are no longer shipped by lucide, so these two are inline SVGs.
const Github = ({ size = 22 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 .5A11.5 11.5 0 0 0 .5 12c0 5.08 3.29 9.39 7.86 10.91.58.1.79-.25.79-.56v-2c-3.2.7-3.87-1.37-3.87-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.42-2.7 5.4-5.27 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12 11.5 11.5 0 0 0 12 .5Z" />
  </svg>
);
const Linkedin = ({ size = 22 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
  </svg>
);

const socials = [
  { href: links.github, icon: Github, label: 'GitHub' },
  { href: links.linkedin, icon: Linkedin, label: 'LinkedIn' },
  { href: `mailto:${links.email}`, icon: Mail, label: 'Email' },
];

export default function Footer({ t }) {
  const f = t.footer;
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
    <footer id="contact" className="footer">
      <div className="footer__in">
        <motion.div className="center" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
          <h2 className="title">{f.title}</h2>
          <p className="hand hand--rose">{f.sub}</p>
        </motion.div>

        <motion.div className="ring" initial={{ opacity: 0, scale: 0.7 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}>
          <i className="ring__spin" />
          <i className="ring__glow" />
          <img src={photo} alt="Farah Belaidouni" draggable={false} />
        </motion.div>

        <motion.div className="contact-line" initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.25 }}>
          <a href={`mailto:${links.email}`}><Mail size={16} /> {links.email}</a>
          <span className="sep">|</span>
          <span><MapPin size={16} /> {f.place}</span>
        </motion.div>

        <div className="socials">
          {socials.map(({ href, icon: Icon, label }, i) => (
            <motion.a
              key={label}
              href={href}
              target={href.startsWith('http') ? '_blank' : undefined}
              rel="noopener noreferrer"
              title={label}
              aria-label={label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.3 + i * 0.1 }}
              whileHover={{ y: -5, scale: 1.08 }}
            >
              <Icon size={22} />
            </motion.a>
          ))}
        </div>

        <div className="center">
          <motion.button className="pill-btn pill-btn--rose" onClick={copy} whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
            <Copy size={16} /> {copied ? f.copied : f.copy}
          </motion.button>
        </div>

        <div className="center">
          <motion.button className="to-top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} whileHover={{ y: -3 }}>
            <ArrowUp size={16} /> {f.top}
          </motion.button>
        </div>

        <div className="center"><Signature /></div>

        <p className="copy">© {new Date().getFullYear()} Farah Belaidouni. {f.made} 🌸</p>
      </div>
    </footer>
  );
}
