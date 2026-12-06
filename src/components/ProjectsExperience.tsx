import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'motion/react';
import './gallery.css';

const projects = [
  { host: 'karpcompany', name: 'KARPE Company', category: 'E-commerce', detail: 'Da vitrine ao carrinho: uma loja com a identidade da marca.', color: '#bcb8ff' },
  { host: 'barbearia-blade', name: 'Barbearia Blade', category: 'Serviços locais', detail: 'O estilo da barbearia no primeiro contato, com agendamento online.', color: '#dcba82' },
  { host: 'sonicpizzas', name: 'Sonic Pizzas', category: 'Cardápio digital', detail: 'Do sabor escolhido ao pedido no WhatsApp em poucos toques.', color: '#ff9875' },
  { host: 'descubramais', name: 'Trajetória Descubra+', category: 'Plataforma de inclusão', detail: 'Perfis, trilhas e um painel para explorar caminhos profissionais.', color: '#8ee1bf' },
  { host: 'restauranteelegancy', name: 'Restaurante Elegante', category: 'Hospitalidade', detail: 'Cardápio, galeria e reservas reunidos na mesma experiência.', color: '#efc8aa' },
];
const count = projects.length;
const wrap = (n: number) => ((n % count) + count) % count;

export default function ProjectsExperience({ onBudget }: { onBudget: () => void }) {
  const section = useRef<HTMLElement>(null);
  const touch = useRef({ x: 0, y: 0 });
  const suppressClick = useRef(false);
  const scrollStep = useRef(0);
  const [turn, setTurn] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const reduceMotion = useReducedMotion();
  const index = wrap(turn);
  const current = projects[index];

  useEffect(() => {
    const node = section.current;
    if (!node || reduceMotion) return;
    const update = () => {
      const stage = node.firstElementChild as HTMLElement;
      if (getComputedStyle(stage).position !== 'sticky') {
        scrollStep.current = 0;
        return;
      }
      const travel = node.offsetHeight - stage.offsetHeight;
      const progress = Math.max(0, Math.min(1, -node.getBoundingClientRect().top / travel));
      const next = Math.round(progress * (count - 1));
      const delta = next - scrollStep.current;
      scrollStep.current = next;
      if (delta) setTurn(value => value + delta);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [reduceMotion]);

  return (
    <section id="projetos" ref={section} className="gallery-runway" aria-label="Projetos selecionados">
      <div className="gallery-stage" onKeyDown={e => {
        if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
          e.preventDefault();
          setTurn(n => n + (e.key === 'ArrowRight' ? 1 : -1));
        }
      }}>
        <header className="gallery-heading"><div><small>01 / Arquivo de projetos</small><h2>Projetos feitos<span>.</span></h2></div><a href="#servicos">Ver serviços ↓</a></header>
        <div className="mirror-space" onTouchStart={e => {
          touch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
          suppressClick.current = false;
        }} onTouchEnd={e => {
          const dx = e.changedTouches[0].clientX - touch.current.x;
          const dy = e.changedTouches[0].clientY - touch.current.y;
          if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) {
            suppressClick.current = true;
            setTurn(n => n + (dx < 0 ? 1 : -1));
          }
        }} onClickCapture={e => {
          if (suppressClick.current) {
            e.preventDefault();
            e.stopPropagation();
            suppressClick.current = false;
          }
        }}>
          <div className="mirror-ring" style={{ transform: `translateZ(calc(-1 * var(--radius))) rotateY(${-turn * 360 / count}deg)` }}>
            {projects.map((project, i) => (
              <a key={project.host} className={`mirror ${i === index ? 'is-front' : ''}`} href={`https://${project.host}.netlify.app`} target="_blank" rel="noopener noreferrer" tabIndex={i === index ? 0 : -1} aria-hidden={i !== index} aria-label={`Abrir ${project.name} em nova aba`}
                style={{
                  transform: `rotateY(${i * 360 / count}deg) translateZ(var(--radius)) rotateY(${-58 * Math.sin((i - index) * 2 * Math.PI / count)}deg)`,
                  color: project.color,
                }}
                onClick={e => {
                  if (i !== index) {
                    e.preventDefault();
                    const forward = wrap(i - index);
                    setTurn(n => n + (forward > count / 2 ? forward - count : forward));
                  }
                }}>
                <div className="mirror-bar"><span>KA / 0{i + 1}</span><span>{project.host}.netlify.app ↗</span></div>
                <img src={`/projetos/${project.host}.webp`} loading="lazy" alt="" />
              </a>
            ))}
          </div>
        </div>
        <div className="gallery-caption">
          <div aria-live="polite"><small>0{index + 1} / 05 · {current.category}</small><h3>{current.name}</h3><p>{current.detail}</p></div>
          <div className="gallery-actions"><div className="gallery-controls"><button aria-label="Projeto anterior" onClick={() => setTurn(n => n - 1)}>←</button><button aria-label="Próximo projeto" onClick={() => setTurn(n => n + 1)}>→</button></div><button className="gallery-budget" onClick={onBudget}>Quero um projeto assim ↗</button></div>
        </div>
        <div className="gallery-guide"><span><span className="orbit-scroll-tip">Role ou use as setas</span><span className="orbit-touch-tip">Deslize ou use as setas</span> · abra o projeto central</span><button aria-expanded={expanded} onClick={() => setExpanded(v => !v)}>Índice {expanded ? '−' : '+'}</button></div>
        {expanded && <nav className="gallery-index" aria-label="Escolher projeto">{projects.map((p, i) => <button key={p.host} onClick={() => { setTurn(n => n + i - index); setExpanded(false); }}>0{i + 1} / {p.name}</button>)}</nav>}
      </div>
    </section>
  );
}
