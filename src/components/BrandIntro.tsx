import { useEffect, useState } from 'react';
import { useReducedMotion } from 'motion/react';
import logo from '../assets/images/LogoPrincipal.png';

export default function BrandIntro() {
  const reduceMotion = useReducedMotion();
  const [visible, setVisible] = useState(() => !window.location.hash && window.scrollY < 10);

  useEffect(() => {
    const timer = window.setTimeout(() => setVisible(false), 2100);
    const dismiss = () => setVisible(false);
    window.addEventListener('keydown', dismiss);
    window.addEventListener('wheel', dismiss, { passive: true });
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', dismiss);
      window.removeEventListener('wheel', dismiss);
    };
  }, []);

  if (!visible || reduceMotion) return null;
  return (
    <div className="brand-intro">
      <svg viewBox="0 0 1000 600" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        {[0, 1, 2, 3].map((i) => (
          <g key={i} transform={`rotate(${90 * i} 500 300)`}>
            <path pathLength="1" d="M-160 185H280L355 260H435L485 310" />
            <path pathLength="1" d="M-160 208H275L353 286H412" />
            <circle cx="412" cy="286" r="3" />
          </g>
        ))}
      </svg>
      <div className="brand-lockup"><img src={logo} alt="KA Tech Solutions" /><span>Pirapora, MG · Estúdio digital</span></div>
      <button onClick={() => setVisible(false)}>Pular abertura ↗</button>
    </div>
  );
}
