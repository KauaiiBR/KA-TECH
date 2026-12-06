import { useState, useEffect } from 'react';
import { Menu, X, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import kaTechLogo from '../assets/images/LogoPrincipal.png';

interface HeaderProps {
  onOpenBudgetModal: () => void;
}

export default function Header({ onOpenBudgetModal }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('inicio');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      // Track active section on scroll
      const sections = ['inicio', 'projetos', 'servicos', 'diferenciais', 'fundador', 'contato'];
      const scrollPosition = window.scrollY + 120;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuItems = [
    { id: 'inicio', label: 'Início' },
    { id: 'projetos', label: 'Projetos' },
    { id: 'servicos', label: 'Serviços' },
    { id: 'diferenciais', label: 'Diferenciais' },
    { id: 'fundador', label: 'Fundador' },
    { id: 'contato', label: 'Contato' }
  ];

  const handleNavClick = (id: string) => {
    setIsMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <>
      <header
        id="app-header"
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-[#0A0A0Ae8] backdrop-blur-md border-b border-white/10 py-2 shadow-lg shadow-[#000000]/80'
            : 'bg-transparent py-3'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div 
              onClick={() => handleNavClick('inicio')}
               className="flex items-center space-x-2 cursor-pointer group"
               role="button"
               tabIndex={0}
               onKeyDown={(event) => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); handleNavClick('inicio'); } }}
              id="header-logo"
            >
              <img 
                src={kaTechLogo} 
                alt="KA Tech Solutions" 
                className="w-12 h-12 sm:w-14 sm:h-14 object-contain transition-transform duration-300 group-hover:scale-105"
              />
              <div className="flex flex-col hidden sm:block">
                <span className="font-display font-black text-white text-base leading-none tracking-wider group-hover:text-[#7C3AED] transition-colors duration-300">
                  KA TECH
                </span>
                <span className="text-[9px] text-gray-500 font-mono tracking-widest uppercase">
                  SOLUTIONS
                </span>
              </div>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-6" id="desktop-nav" aria-label="Navegação principal">
              {menuItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`font-sans text-xs uppercase tracking-wider font-semibold transition-colors duration-300 cursor-pointer relative py-1 ${
                    activeSection === item.id ? 'text-[#bb99ff]' : 'text-gray-300 hover:text-white'
                  }`}
                >
                  {item.label}
                  {activeSection === item.id && (
                    <motion.div
                      layoutId="activeIndicator"
                       className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#bb99ff]"
                      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                    />
                  )}
                </button>
              ))}
            </nav>

            {/* CTAs and Menu Trigger */}
            <div className="flex items-center space-x-4">
              <button
                onClick={onOpenBudgetModal}
                className="hidden sm:flex items-center space-x-1.5 bg-[#a77aff] hover:bg-white text-[#100820] px-4 py-3 font-display font-black text-xs uppercase tracking-wider transition-all duration-300 cursor-pointer"
                id="header-cta-btn"
              >
                <span>Orçamento Rápido</span>
                <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="lg:hidden text-gray-300 hover:text-white p-1 cursor-pointer focus:outline-none"
                aria-label={isMobileMenuOpen ? 'Fechar menu' : 'Abrir menu'}
                aria-expanded={isMobileMenuOpen}
                id="header-mobile-menu-trigger"
              >
                {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu Backdrop & Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-black/95 z-40 lg:hidden flex flex-col justify-center px-6"
            id="mobile-nav-overlay"
          >
            <div className="space-y-6 flex flex-col items-center">
              {menuItems.map((item, index) => (
                <motion.button
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 15 }}
                  transition={{ delay: index * 0.05 }}
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`font-display font-black text-2xl uppercase tracking-widest ${
                    activeSection === item.id ? 'text-[#7C3AED]' : 'text-gray-300 hover:text-white'
                  }`}
                >
                  {item.label}
                </motion.button>
              ))}

              <motion.button
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 15 }}
                transition={{ delay: menuItems.length * 0.05 }}
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  onOpenBudgetModal();
                }}
                className="mt-6 flex items-center space-x-2 bg-[#7C3AED] text-white px-6 py-3.5 rounded-md font-display font-extrabold text-sm uppercase tracking-widest w-full justify-center"
              >
                <span>Orçamento Rápido</span>
                <ArrowRight size={16} />
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
