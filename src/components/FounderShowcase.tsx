import { ArrowUpRight } from 'lucide-react';
import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import founderPhoto from '../assets/images/fundador.png';

export default function FounderShowcase() {
  const reduceMotion = useReducedMotion();
  const portrait = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: portrait, offset: ['start end', 'start center'] });
  const opening = useTransform(scrollYProgress, [0, 1], ['inset(0 49% 0 49%)', 'inset(0 0% 0 0%)']);

  return (
    <section id="fundador" className="relative overflow-hidden border-t border-white/10 bg-[#110c19] py-24 sm:py-32">
      <div className="absolute -right-36 top-0 h-[600px] w-[600px] rounded-full bg-violet-700/10 blur-[120px]" aria-hidden="true" />
      <div className="relative mx-auto max-w-[1600px] px-5 sm:px-10 lg:px-16">
        <div className="mb-14 border-t border-white/20 pt-6 font-mono text-xs uppercase tracking-[0.22em] text-[#b48aff]">04 / Por trás da KA Tech</div>
        <div className="grid items-center gap-12 lg:grid-cols-[45%_55%] lg:gap-16">
          <div ref={portrait} className="relative mx-auto w-full max-w-[240px] sm:max-w-[300px] lg:max-w-[340px]">
            <div className="absolute -left-4 -top-4 h-full w-full border border-[#a77aff]/50" aria-hidden="true" />
            <motion.img src={founderPhoto} alt="Kauã Ribeiro da Paixão, fundador da KA Tech Solutions" loading="lazy" width={941} height={1672} style={{ clipPath: reduceMotion ? 'none' : opening }} className="relative block h-auto w-full" />
            <span className="relative block w-fit bg-[#a77aff] px-5 py-3 font-mono text-[10px] font-bold uppercase tracking-[0.15em] text-[#100820]">Fundador / Desenvolvedor</span>
          </div>
          <motion.div initial={reduceMotion ? false : { opacity: 0, y: 35 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.15 }} className="lg:pr-10">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#b48aff]">Muito além das telas</span>
            <h2 className="mt-6 max-w-[18ch] font-display text-[clamp(2rem,4vw,3.75rem)] font-black leading-[1.08] tracking-tight text-white">Quem está por trás do <span className="text-[#a77aff]">código</span></h2>
            <p className="mt-9 max-w-xl text-lg leading-relaxed text-white/70">Eu sou Kauã Ribeiro da Paixão, fundador da KA Tech. Acredito que uma boa solução começa ouvindo quem está do outro lado. Por isso, crio experiências digitais com personalidade, estratégia e atenção a cada detalhe.</p>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-white/50">De Pirapora, MG, para marcas que querem ir mais longe. Do primeiro esboço ao lançamento, a ideia é simples: construir algo que faça sentido para o seu negócio.</p>
            <div className="mt-10 flex flex-wrap gap-6">
              <a href="#contato" className="group inline-flex items-center gap-4 border-b border-[#b48aff] pb-3 font-display text-xs font-black uppercase tracking-[0.14em] text-white hover:text-[#b48aff]">Vamos conversar <ArrowUpRight size={18} className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" /></a>
              <a href="https://kauapaixaoport.netlify.app" target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-4 border-b border-white/30 pb-3 font-display text-xs font-black uppercase tracking-[0.14em] text-white/65 hover:text-white">Portfólio pessoal <ArrowUpRight size={18} className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" /></a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
