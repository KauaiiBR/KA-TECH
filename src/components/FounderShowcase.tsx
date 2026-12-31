import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { useRef, useState } from 'react';
import founderPhoto from '../assets/images/fundador.png';
import tiagoPhoto from '../assets/images/tiago.jpeg';
import './founder-showcase.css';

const people = [
  {
    name: 'Kauã',
    detail: 'Fundador / Full-stack',
    role: 'Fundador e proprietário / Desenvolvedor full-stack',
    introduction: 'Eu sou Kauã Ribeiro da Paixão, fundador e proprietário da KA Tech e desenvolvedor full-stack. Transformo necessidades reais em soluções digitais completas, conectando estratégia, interface e tecnologia do planejamento à implementação.',
    complement: 'Acredito que uma boa solução começa ouvindo quem está do outro lado. De Pirapora, MG, crio experiências digitais com personalidade, atenção aos detalhes e foco no que faz sentido para cada negócio.',
    photo: founderPhoto,
    alt: 'Retrato de Kauã Ribeiro da Paixão, fundador da KA Tech Solutions',
  },
  {
    name: 'Tiago',
    detail: 'Sócio / Produto e Experiência',
    role: 'Sócio / Produto e Experiência Digital',
    introduction: 'Como sócio da KA Tech, Tiago atua na frente de Produto e Experiência Digital, conectando as necessidades de cada negócio à forma como as pessoas usam a tecnologia.',
    complement: 'Seu trabalho une visão de produto e atenção às interfaces para criar jornadas claras, funcionais e coerentes, do primeiro contato à entrega.',
    photo: tiagoPhoto,
    alt: 'Retrato de Tiago, sócio da KA Tech Solutions',
  },
];

export default function FounderShowcase() {
  const [active, setActive] = useState(0);
  const [announcement, setAnnouncement] = useState('');
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const suppressClick = useRef(false);

  const selectPerson = (index: number) => {
    setActive(index);
    setAnnouncement(`${people[index].name}, ${people[index].role}`);
  };

  const current = people[active];

  return (
    <section id="fundador" className="people-showcase">
      <div className="people-showcase__glow" aria-hidden="true" />
      <div className="people-showcase__inner">
        <div className="people-showcase__eyebrow">04 / Por trás da KA Tech</div>
        <div className="people-showcase__layout">
          <div className="people-showcase__gallery" onKeyDown={(event) => {
            if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
              event.preventDefault();
              selectPerson((active + (event.key === 'ArrowRight' ? 1 : people.length - 1)) % people.length);
            }
          }}>
            <div className="people-showcase__topline">
              <span>Retratos / KA Tech</span>
              <span>0{active + 1} — 0{people.length}</span>
            </div>
            <div
              className="people-showcase__portraits"
              data-active={active}
              onTouchStart={(event) => {
                touchStart.current = { x: event.touches[0].clientX, y: event.touches[0].clientY };
                suppressClick.current = false;
              }}
              onTouchEnd={(event) => {
                if (!touchStart.current) return;
                const dx = event.changedTouches[0].clientX - touchStart.current.x;
                const dy = event.changedTouches[0].clientY - touchStart.current.y;
                if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) {
                  suppressClick.current = true;
                  selectPerson(dx < 0 ? 1 : 0);
                }
                touchStart.current = null;
              }}
              onClickCapture={(event) => {
                if (suppressClick.current) {
                  event.preventDefault();
                  event.stopPropagation();
                  suppressClick.current = false;
                }
              }}
            >
              {people.map((person, index) => (
                <button
                  key={person.name}
                  type="button"
                  className={`people-showcase__portrait people-showcase__portrait--${index}`}
                  aria-label={`Destacar retrato de ${person.name}`}
                  aria-pressed={active === index}
                  onClick={() => selectPerson(index)}
                >
                  <img src={person.photo} alt={person.alt} loading="lazy" />
                  <span className="people-showcase__portrait-shade" aria-hidden="true" />
                  <span className="people-showcase__portrait-info">
                    <span className="people-showcase__portrait-number">0{index + 1} / Retrato</span>
                    <span className="people-showcase__portrait-name">{person.name}</span>
                    <span className="people-showcase__portrait-detail">{person.detail}</span>
                  </span>
                </button>
              ))}
            </div>
            <div className="people-showcase__controls">
              <div className="people-showcase__tabs" role="group" aria-label="Escolher pessoa">
                {people.map((person, index) => (
                  <button key={person.name} type="button" aria-pressed={active === index} onClick={() => selectPerson(index)}>0{index + 1} / {person.name}</button>
                ))}
              </div>
              <div className="people-showcase__arrows">
                <button type="button" aria-label="Retrato anterior" onClick={() => selectPerson((active + people.length - 1) % people.length)}><ArrowLeft size={18} /></button>
                <button type="button" aria-label="Próximo retrato" onClick={() => selectPerson((active + 1) % people.length)}><ArrowRight size={18} /></button>
              </div>
            </div>
            <span className="sr-only" aria-live="polite">{announcement}</span>
          </div>
          <div className="people-showcase__story">
            <div key={active} className="people-showcase__copy">
              <span className="people-showcase__kicker">{current.role}</span>
              <h2>{current.name}<span>.</span></h2>
              <div className="people-showcase__rule" aria-hidden="true" />
              <p>{current.introduction}</p>
              <p>{current.complement}</p>
            </div>
            <div className="people-showcase__links">
              <a href="#contato">Vamos conversar <ArrowUpRight size={18} aria-hidden="true" /></a>
              {active === 0 && <a href="https://kauapaixaoport.netlify.app" target="_blank" rel="noopener noreferrer">Portfólio pessoal <ArrowUpRight size={18} aria-hidden="true" /></a>}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
