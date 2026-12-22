import { useEffect, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { motion } from 'framer-motion';
import { skills, skillAliases } from '../data.js';

// Points evenly spread on a sphere (golden-angle spiral).
const points = skills.map((_, i) => {
  const phi = Math.acos(1 - (2 * (i + 0.5)) / skills.length);
  const theta = Math.PI * (1 + Math.sqrt(5)) * i;
  return [Math.cos(theta) * Math.sin(phi), Math.sin(theta) * Math.sin(phi), Math.cos(phi)];
});

const TILT_MAX = Math.PI / 3;

// Faint wireframe rendered in WebGL; the icons themselves are DOM so they stay crisp and clickable.
function Wire({ rot }) {
  const group = useRef();
  const { size, camera } = useThree();
  useEffect(() => {
    camera.zoom = size.width / 2.5;
    camera.updateProjectionMatrix();
  }, [size, camera]);
  useFrame(() => group.current.rotation.set(rot.current.x, rot.current.y, 0));
  return (
    <group ref={group}>
      <mesh>
        <sphereGeometry args={[1, 24, 16]} />
        <meshBasicMaterial color="#d98aa6" wireframe transparent opacity={0.2} />
      </mesh>
    </group>
  );
}

function Icon({ s, onFail }) {
  return <img src={`https://cdn.simpleicons.org/${s.slug}`} alt="" draggable={false} onError={onFail} />;
}

function Globe({ matches, onPick, active, hint }) {
  const box = useRef(null);
  const tags = useRef([]);
  const [broken, setBroken] = useState({});
  const [touched, setTouched] = useState(false);
  const rot = useRef({ x: 0.25, y: 0, drag: false, resumeAt: 0, lx: 0, ly: 0 });

  useEffect(() => {
    let raf;
    const loop = () => {
      const r = rot.current;
      if (!r.drag && performance.now() > r.resumeAt) r.y += 0.003; // auto-rotate, resumes 2s after letting go
      const w = box.current ? box.current.clientWidth : 500;
      const R = w / 2.5;
      const cx = Math.cos(r.x), sx = Math.sin(r.x), cy = Math.cos(r.y), sy = Math.sin(r.y);
      points.forEach((p, i) => {
        const el = tags.current[i];
        if (!el) return;
        // rotate around Y then X (same order as the three.js group)
        const x = p[0] * cy + p[2] * sy;
        let z = -p[0] * sy + p[2] * cy;
        const y = p[1] * cx - z * sx;
        z = p[1] * sx + z * cx;
        const depth = (z + 1) / 2;
        el.style.transform = `translate(-50%,-50%) translate(${x * R}px,${-y * R}px) scale(${0.6 + depth * 0.6})`;
        el.style.opacity = String(0.2 + depth * 0.8);
        el.style.zIndex = String(Math.round(depth * 100));
        el.style.pointerEvents = depth > 0.4 ? 'auto' : 'none';
      });
      raf = requestAnimationFrame(loop);
    };
    loop();
    return () => cancelAnimationFrame(raf);
  }, []);

  const down = (e) => {
    if (e.target.closest('button')) return; // let icon clicks through
    const r = rot.current;
    r.drag = true; r.lx = e.clientX; r.ly = e.clientY;
    setTouched(true);
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const move = (e) => {
    const r = rot.current;
    if (!r.drag) return;
    r.y += (e.clientX - r.lx) * 0.005;
    r.x = Math.max(-TILT_MAX, Math.min(TILT_MAX, r.x + (e.clientY - r.ly) * 0.005));
    r.lx = e.clientX; r.ly = e.clientY;
  };
  const up = () => {
    const r = rot.current;
    if (r.drag) r.resumeAt = performance.now() + 2000;
    r.drag = false;
  };

  return (
    <div className="globe-wrap">
      <div className="globe" ref={box} onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}>
        <Canvas orthographic camera={{ position: [0, 0, 10], zoom: 160 }} gl={{ alpha: true }} dpr={[1, 1.5]}>
          <Wire rot={rot} />
        </Canvas>
        {skills.map((s, i) => (
          <button
            key={s.name}
            ref={(el) => (tags.current[i] = el)}
            data-name={s.name}
            className={`ico ${matches(s.name) ? 'has' : ''} ${active === s.name ? 'on' : ''}`}
            onClick={() => matches(s.name) && onPick(s.name)}
            aria-label={s.name}
          >
            {broken[s.slug] ? <b>{s.abbr}</b> : <Icon s={s} onFail={() => setBroken((b) => ({ ...b, [s.slug]: true }))} />}
          </button>
        ))}
      </div>
      <p className="hand hint" style={{ opacity: touched ? 0 : 0.8 }}>{hint}</p>
    </div>
  );
}

export default function Skills({ t, filter, setFilter }) {
  const s = t.skills;
  const matches = (name) => {
    const wanted = [name, ...(skillAliases[name] || [])].map((x) => x.toLowerCase());
    return t.projects.items.some((p) => p.stack.some((x) => wanted.includes(x.toLowerCase())));
  };

  const pick = (name) => {
    setFilter(name === filter ? null : name);
    // wait a tick so the filtered list has rendered before scrolling to it
    setTimeout(() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' }), 80);
  };

  return (
    <section className="section" id="skills">
      <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
        <h2 className="title title--rose">{s.title}</h2>
        <p className="hand">{s.sub}</p>
      </motion.div>
      <Globe matches={matches} onPick={pick} active={filter} hint={s.hint} />
    </section>
  );
}
