import { useRef } from 'react';
import { ArrowDownRight, ArrowUpRight, MoveDown } from 'lucide-react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import heroPoster from '../assets/images/ka_tech_purple_hero_bg_1780802489675.png';

interface HeroProps {
  onCtaClick: () => void;
}

export default function Hero({ onCtaClick }: HeroProps) {
  const ref = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const titleY = useTransform(scrollYProgress, [0, 1], [0, 180]);
  const backdropY = useTransform(scrollYProgress, [0, 1], [0, 85]);
  const fade = useTransform(scrollYProgress, [0, 0.85], [1, 0]);

  return (
    <section ref={ref} id="inicio" className="hero-editorial relative flex min-h-[100svh] flex-col justify-end overflow-hidden bg-[#09070d]">
      <motion.div className="absolute inset-0" style={{ y: reduceMotion ? 0 : backdropY }}>
        <video autoPlay muted loop playsInline preload="metadata" poster={heroPoster} src="/videos/hero-background.mp4" className="h-full w-full object-cover opacity-35" aria-hidden="true" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#09070d]/50 via-[#09070d]/20 to-[#09070d]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#09070d]/80 via-transparent to-[#09070d]/30" />
      </motion.div>
      <div className="hero-grid absolute inset-0 opacity-40" aria-hidden="true" />
      <div className="absolute left-[-15%] top-[20%] h-[40vw] w-[40vw] rounded-full bg-violet-700/15 blur-[130px]" aria-hidden="true" />

      <motion.div className="relative z-10 mx-auto w-full max-w-[1600px] px-5 pb-14 pt-36 sm:px-10 lg:px-16 lg:pb-20" style={{ y: reduceMotion ? 0 : titleY, opacity: reduceMotion ? 1 : fade }}>
        <motion.div initial={reduceMotion ? false : { opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="mb-8 flex items-center gap-3 font-mono text-[10px] font-semibold uppercase tracking-[0.24em] text-violet-200 sm:text-xs">
          <span className="h-2 w-2 rounded-full bg-[#ab79ff] shadow-[0_0_16px_#a56aff]" />
          Estúdio digital independente · Pirapora, MG
        </motion.div>

        <motion.h1 initial={reduceMotion ? false : { opacity: 0, y: 44 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.1 }} className="hero-title max-w-[1300px] font-display font-black uppercase leading-[1.05] tracking-tight text-white">
          Tecnologia que<br />
          <span className="text-[#ad7cff]">impulsiona resultados</span>
        </motion.h1>

        <div className="mt-10 flex flex-col gap-9 border-t border-white/20 pt-7 md:mt-14 md:flex-row md:items-end md:justify-between">
          <motion.p initial={reduceMotion ? false : { opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.35 }} className="max-w-lg text-base leading-relaxed text-white/70 sm:text-lg">
            Seu cliente quer ver o cardápio, marcar um horário ou comprar. A KA Tech cria o site que leva do primeiro olhar ao próximo passo.
          </motion.p>
          <motion.div initial={reduceMotion ? false : { opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.45 }} className="flex flex-wrap gap-3">
            <a href="#projetos" className="editorial-button group inline-flex items-center gap-6 bg-[#a77aff] px-6 py-4 font-display text-xs font-black uppercase tracking-[0.13em] text-[#100820] transition-colors hover:bg-white">
              Explorar projetos <ArrowUpRight size={18} className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
            </a>
            <button onClick={onCtaClick} className="editorial-button group inline-flex items-center gap-6 border border-white/40 px-6 py-4 font-display text-xs font-black uppercase tracking-[0.13em] text-white transition-colors hover:border-violet-300 hover:text-violet-200">
              Começar um projeto <ArrowUpRight size={18} className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
            </button>
          </motion.div>
        </div>
      </motion.div>

      <div className="relative z-10 flex items-end justify-between border-t border-white/10 px-5 py-5 font-mono text-[10px] uppercase tracking-[0.2em] text-white/45 sm:px-10 lg:px-16">
        <span>KA TECH © {new Date().getFullYear()}</span>
        <a href="#projetos" className="flex items-center gap-2 text-white/75 transition-colors hover:text-white">Role para descobrir <MoveDown size={14} /></a>
        <ArrowDownRight size={20} className="hidden text-violet-300 sm:block" />
      </div>
    </section>
  );
}
