import { motion, useScroll, useTransform, AnimatePresence } from 'motion/react';
import { 
  ArrowRight, 
  Layers, 
  Monitor, 
  Palette, 
  Zap, 
  ChevronDown,
  Instagram,
  Twitter,
  Linkedin,
  Mail,
  Menu,
  X,
  MailIcon,
  PhoneIcon,
  MapPinIcon
} from 'lucide-react';
import { useState, useRef, useEffect } from 'react';
import InteractiveNeuralVortex from './components/ui/interactive-neural-vortex-background.tsx';
import ExpandOnHover from './components/ui/expand-cards.tsx';
import { TiltCard } from './components/ui/tilt-card.tsx';
import { ContactCard } from './components/ui/contact-card.tsx';
import { Input } from './components/ui/input.tsx';
import { Button } from './components/ui/button.tsx';
import { Label } from './components/ui/label.tsx';
import { Textarea } from './components/ui/textarea.tsx';

// Sections
const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${scrolled || mobileMenuOpen ? 'bg-[#000000]/90 backdrop-blur-xl py-4 border-b border-white/10' : 'bg-transparent py-8'}`}>
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center text-white">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="font-bold text-xl tracking-tighter z-50 flex items-center gap-2"
        >
          <span className="tracking-widest">MÍSTICA</span>
          <span className="font-light opacity-40 text-[10px] uppercase tracking-[0.3em]">Studio</span>
        </motion.div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-12 text-[10px] uppercase tracking-[0.2em] font-bold text-zinc-400">
          {[
            { label: 'Portfólio', id: 'portfolio' },
            { label: 'Serviços', id: 'servicos' },
            { label: 'Sobre', id: 'sobre' }
          ].map((item) => (
            <motion.a 
              key={item.id}
              whileHover={{ color: '#fff', scale: 1.05 }}
              href={`#${item.id}`}
              className="hover:text-white transition-all cursor-pointer relative group"
            >
              {item.label}
              <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-blue-500 transition-all group-hover:w-full" />
            </motion.a>
          ))}
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-white text-black px-6 py-2.5 font-extrabold tracking-widest text-[9px] hover:bg-zinc-200 transition-colors"
            onClick={() => document.getElementById('contato')?.scrollIntoView({ behavior: 'smooth' })}
          >
            CONTATO
          </motion.button>
        </div>

        {/* Mobile menu toggle */}
        <button 
          className="md:hidden text-white z-50"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>

        {/* Mobile Menu Overlay */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, x: '100%' }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed inset-0 bg-black flex flex-col items-center justify-center gap-10 md:hidden z-40"
            >
              {['Portfólio', 'Serviços', 'Sobre'].map((item) => (
                <a 
                  key={item}
                  href={`#${item.toLowerCase().replace('ó', 'o').replace('ç', 'c')}`}
                  className="text-4xl font-extrabold uppercase tracking-tighter"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item}
                </a>
              ))}
              <button 
                className="bg-white text-black px-12 py-5 font-extrabold uppercase tracking-widest text-sm mt-4"
                onClick={() => {
                  setMobileMenuOpen(false);
                  document.getElementById('contato')?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                CONTATO
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </nav>
  );
};

const Hero = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section ref={containerRef} className="relative h-screen min-h-[800px] w-full overflow-hidden bg-black flex items-center justify-center">
      <InteractiveNeuralVortex />
      
      <motion.div 
        style={{ y, opacity }}
        className="relative z-10 max-w-7xl w-full mx-auto flex flex-col items-start text-left px-6 md:px-12 pt-20"
      >
        <motion.span 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="text-zinc-500 font-bold text-[10px] md:text-xs uppercase tracking-[0.4em] mb-8 flex items-center gap-4"
        >
          <span className="w-8 h-[1px] bg-zinc-400" />
          Design premium • Experiência imersiva
        </motion.span>

        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="text-6xl sm:text-7xl md:text-8xl lg:text-[140px] font-extrabold leading-[0.85] tracking-tighter uppercase mb-8 font-display"
        >
          CRIAMOS O <br /> 
          FUTURO <br /> 
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-blue-600">DIGITAL.</span>
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="max-w-xl text-gray-400 text-sm md:text-lg uppercase tracking-widest leading-relaxed mb-12 opacity-80"
        >
          Soluções digitais que combinam estratégia, design e tecnologia para marcas que querem ir além.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-start gap-6 w-full sm:w-auto"
        >
          <motion.button 
            whileHover={{ scale: 1.05, backgroundColor: '#f4f4f5' }}
            whileTap={{ scale: 0.95 }}
            onClick={() => document.getElementById('contato')?.scrollIntoView({ behavior: 'smooth' })}
            className="w-full sm:w-auto px-10 py-5 bg-white text-black font-extrabold uppercase tracking-widest text-[11px] flex items-center justify-center gap-3 transition-colors shadow-2xl shadow-blue-500/20"
          >
            Faça um orçamento <ArrowRight size={14} />
          </motion.button>
          <motion.button 
            whileHover={{ scale: 1.05, borderColor: '#fff' }}
            whileTap={{ scale: 0.95 }}
            onClick={() => document.getElementById('portfolio')?.scrollIntoView({ behavior: 'smooth' })}
            className="w-full sm:w-auto px-10 py-5 border border-white/20 text-white font-extrabold uppercase tracking-widest text-[11px] flex items-center justify-center gap-3 hover:bg-white/5 transition-all"
          >
            Conheça nosso trabalho <ArrowRight size={14} />
          </motion.button>
        </motion.div>

        {/* Social Proof */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="mt-32 w-full lg:max-w-4xl flex flex-wrap lg:flex-nowrap items-center justify-start gap-8 lg:gap-16 grayscale opacity-40 hover:grayscale-0 hover:opacity-100 transition-all duration-700"
        >
          <span className="text-[10px] font-bold tracking-widest uppercase mb-4 lg:mb-0 lg:mr-4 w-full lg:w-auto opacity-30 text-zinc-500">Marcas que confiam:</span>
          {['ACME', 'NEXUS', 'PULSE', 'VERTEX', 'LUMEN'].map((logo) => (
            <span key={logo} className="font-display font-black text-xl md:text-2xl tracking-tighter text-zinc-600">{logo}</span>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.3, y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-10 left-1/2 md:left-auto md:right-12 -translate-x-1/2 md:translate-x-0 flex flex-row items-center gap-4 pointer-events-none"
      >
        <div className="hidden md:flex flex-col items-end gap-1">
          <span className="text-[8px] uppercase tracking-[0.3em] font-bold">Mantenha a rítmica</span>
          <span className="text-[7px] uppercase tracking-[0.5em] opacity-60">Role para explorar</span>
        </div>
        <div className="w-10 h-[18px] border border-white/40 rounded-full flex items-center justify-center relative">
            <motion.div 
                animate={{ y: [-4, 4, -4] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="w-1 h-1 bg-white rounded-full shadow-[0_0_8px_rgba(255,255,255,0.8)]"
            />
        </div>
      </motion.div>
      
      <div className="absolute bottom-0 left-0 w-32 h-32 border-t border-r grid-line opacity-20"></div>
    </section>
  );
};

function ServiceCard({ s, idx }: { s: any, idx: number, key?: any }) {
  const videoRef = useRef<HTMLVideoElement>(null);

  const handleMouseEnter = () => {
    if (videoRef.current) {
      videoRef.current.play().catch(e => console.log("Video play failed:", e));
    }
  };

  const handleMouseLeave = () => {
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ delay: idx * 0.1 }}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className="p-6 md:p-12 border-b md:border-b-0 md:border-r last:border-b-0 lg:last:border-r-0 grid-line card-hover flex flex-col justify-between min-h-[400px] md:min-h-[500px] relative transition-all group overflow-hidden"
    >
      {/* video background */}
      <div className="absolute inset-0 z-0 opacity-0 group-hover:opacity-40 transition-opacity duration-700 pointer-events-none">
        <video 
          ref={videoRef}
          src={s.video} 
          loop 
          muted 
          playsInline
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0D0D0D] via-[#0D0D0D]/60 to-transparent" />
      </div>

      <div className="flex justify-between items-start relative z-10">
        <span className="text-[10px] font-bold opacity-30 tracking-widest group-hover:opacity-100 transition-opacity">{s.id} / {s.category}</span>
        <s.icon size={20} className="text-white/10 group-hover:text-white transition-colors" />
      </div>
      
      <div className="relative z-10">
        <h3 className="text-2xl md:text-3xl font-extrabold mb-6 tracking-tighter uppercase leading-none transform group-hover:-translate-y-2 transition-transform duration-500">{s.title}</h3>
        <p className="text-sm text-gray-500 leading-relaxed max-w-sx group-hover:text-gray-200 transition-colors duration-500">
          {s.desc}
        </p>
        <motion.div 
          className="mt-10 h-[1px] w-0 bg-white group-hover:w-full transition-all duration-700"
        />
      </div>
    </motion.div>
  );
}

const Services = () => {
  const services = [
    { id: "01", category: "BRANDING", title: "Identidade Visual", icon: Palette, desc: "Construção de marcas que respiram autoridade e sofisticação no mercado global. Desenvolvemos ecossistemas visuais completos, do logotipo à tipografia personalizada.", video: "/service-branding.mp4" },
    { id: "02", category: "WEB DESIGN", title: "Interfaces Premium", icon: Monitor, desc: "Layouts responsivos focados em conversão e estética minimalista de alto nível. Unimos performance técnica com design de vanguarda para resultados excepcionais.", video: "/service-web.mp4" },
    { id: "03", category: "EXPERIENCE", title: "Design de Produto", icon: Layers, desc: "Experiências digitais que encantam em cada clique e facilitam a jornada. Focamos na usabilidade rítmica e na conexão emocional entre usuário e interface.", video: "/service-ux.mp4" },
    { id: "04", category: "MOTION", title: "Animação Digital", icon: Zap, desc: "Movimento sutil para guiar o usuário em uma jornada tecnológica e fluida. Transformamos estática em vida através de animações que comunicam e engajam.", video: "/service-motion.mp4" }
  ];

  return (
    <section id="servicos" className="bg-[#0D0D0D] text-white">
      <div className="border-b grid-line py-16 md:py-20 px-6 md:px-12">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row justify-between items-start lg:items-end gap-8">
          <div className="max-w-3xl">
             <span className="text-[10px] font-bold opacity-30 tracking-[0.5em] uppercase mb-4 block">Nossas Soluções</span>
             <h2 className="text-4xl md:text-7xl font-extrabold font-display tracking-tighter uppercase leading-none">Serviços de<br />Design<span className="text-white/20">.</span></h2>
          </div>
          <p className="text-xs md:text-sm text-gray-500 max-w-xs leading-relaxed uppercase tracking-widest opacity-60">
            Metodologia mística aplicada à tecnologia moderna para criar resultados palpáveis.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-b grid-line">
        {services.map((s, idx) => (
          <ServiceCard key={s.title} s={s} idx={idx} />
        ))}
      </div>
    </section>
  );
};

const Portfolio = () => {
  return (
    <section id="portfolio" className="py-20 md:py-32 bg-[#0D0D0D] text-white overflow-hidden border-b grid-line">
      <div className="max-w-7xl mx-auto px-6 md:px-12 mb-16">
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-8">
          <div className="max-w-3xl">
            <span className="text-[10px] font-bold opacity-30 tracking-[0.5em] uppercase mb-4 block">Galeria de Projetos</span>
            <h2 className="text-4xl md:text-7xl font-extrabold font-display tracking-tighter uppercase leading-none">Portfólio<span className="text-white/20">.</span></h2>
          </div>
          <p className="text-xs md:text-sm text-gray-500 max-w-xs leading-relaxed uppercase tracking-widest opacity-60">
            Uma seleção de artefatos digitais criados para marcas que buscam o extraordinário.
          </p>
        </div>
      </div>
      <ExpandOnHover />
    </section>
  );
};

const Footer = () => {
  return (
    <footer id="contato" className="py-12 bg-black text-white px-6 md:px-12 border-t grid-line flex flex-col md:flex-row justify-between items-center gap-8 text-[10px] font-medium opacity-50 uppercase tracking-[0.2em] text-center md:text-left">
      <span>&copy; 2024 MÍSTICA DESIGN STUDIO</span>
      <div className="flex flex-wrap justify-center gap-4 md:gap-8 mt-6 md:mt-0">
        <span>São Paulo</span>
        <span>&bull;</span>
        <span>Lisboa</span>
        <span>&bull;</span>
        <span>Nova York</span>
      </div>
    </footer>
  );
};

const About = () => {
  return (
    <section id="sobre" className="relative py-24 md:py-40 bg-[#0D0D0D] text-white border-b grid-line overflow-hidden">
      {/* Decorative background element */}
      <motion.div 
        animate={{ 
          rotate: 360,
          scale: [1, 1.1, 1],
        }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        className="absolute -right-20 -top-20 w-64 h-64 border border-white/5 rounded-full pointer-events-none"
      />
      
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-[10px] font-bold opacity-30 tracking-[0.5em] uppercase mb-6 block">O Estúdio</span>
            <h2 className="text-4xl md:text-7xl font-extrabold font-display tracking-tighter uppercase leading-none mb-8">
              A Mística<br />da Criação<span className="text-white/20">.</span>
            </h2>
            <div className="h-[1px] w-20 bg-white/20 mb-8" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex flex-col gap-6"
          >
            <p className="text-lg md:text-xl text-gray-400 leading-relaxed font-light italic">
              "Acreditamos que o design é a ponte invisível entre a tecnologia bruta e a emoção humana."
            </p>
            <p className="text-sm text-gray-500 leading-relaxed uppercase tracking-widest opacity-80">
              Somos um coletivo de mentes criativas sediadas em São Paulo, operando na intersecção entre arte digital e estratégia de mercado. Nosso processo é rítmico, nosso resultado é absoluto.
            </p>
            <div className="flex gap-12 mt-8">
              <div>
                <div className="text-3xl font-bold font-display">12+</div>
                <div className="text-[10px] uppercase tracking-widest opacity-30 mt-1">Prêmios</div>
              </div>
              <div>
                <div className="text-3xl font-bold font-display">150+</div>
                <div className="text-[10px] uppercase tracking-widest opacity-30 mt-1">Projetos</div>
              </div>
              <div>
                <div className="text-3xl font-bold font-display">08</div>
                <div className="text-[10px] uppercase tracking-widest opacity-30 mt-1">Países</div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Testimonials */}
        <div className="mt-32 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            { 
              name: "Julia Ribeiro", 
              company: "TechFlow", 
              text: "A Mística transformou nossa visão em uma realidade digital palpável. O processo deles é único e os resultados superaram todas as expectativas." 
            },
            { 
              name: "Marcus Souza", 
              company: "Nexus Global", 
              text: "Design de altíssimo nível. Eles não apenas criam sites, eles constroem experiências que definem o futuro de uma marca." 
            },
            { 
              name: "Elena Chen", 
              company: "Aura Lab", 
              text: "Trabalhar com esse time foi uma jornada de descoberta. A atenção aos detalhes e a sensibilidade estética deles é incomparável." 
            }
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
            >
              <TiltCard className="p-8 bg-white/5 border border-white/10 rounded-2xl h-full flex flex-col justify-between group hover:border-white/20 transition-colors">
                <p className="text-gray-400 text-sm leading-relaxed mb-8 group-hover:text-gray-200 transition-colors">
                  "{item.text}"
                </p>
                <div>
                  <div className="text-white font-bold text-sm uppercase tracking-tighter">{item.name}</div>
                  <div className="text-zinc-600 text-[10px] uppercase tracking-widest mt-1 group-hover:text-zinc-400 transition-colors">{item.company}</div>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
      
      {/* Decorative grid pattern bottom left */}
      <div className="absolute bottom-0 left-0 w-32 h-32 border-t border-r grid-line opacity-20" />
    </section>
  );
};

const Contact = () => {
  const categories = ["Branding", "Web Design", "Experience", "Motion"];
  
  return (
    <section id="contato" className="py-24 md:py-40 bg-black text-white border-b grid-line">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <ContactCard
          title="Fale Conosco"
          description="Tem uma ideia extraordinária? Vamos transformá-la em realidade. Respondemos em até 24 horas úteis."
          contactInfo={[
            {
              icon: MailIcon,
              label: 'Email',
              value: 'contato@mistica.studio',
              href: 'mailto:contato@mistica.studio',
            },
            {
              icon: PhoneIcon,
              label: 'WhatsApp',
              value: '+55 11 99999-9999',
              href: 'https://wa.me/5511999999999',
            },
            {
              icon: MapPinIcon,
              label: 'Localização',
              value: 'São Paulo, Brasil',
            }
          ]}
        >
          <form className="w-full space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col gap-2">
                <Label className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold">Nome</Label>
                <Input type="text" placeholder="Seu nome" />
              </div>
              <div className="flex flex-col gap-2">
                <Label className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold">Sobrenome</Label>
                <Input type="text" placeholder="Seu sobrenome" />
              </div>
            </div>
            
            <div className="flex flex-col gap-2">
              <Label className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold">Email</Label>
              <Input type="email" placeholder="email@exemplo.com" />
            </div>
            
            <div className="flex flex-col gap-2">
              <Label className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold">Celular</Label>
              <Input type="tel" placeholder="(11) 99999-0000" />
            </div>

            <div className="flex flex-col gap-2">
              <Label className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold">Categoria de Serviço</Label>
              <select className="flex h-10 w-full rounded-md border border-white/10 bg-white/5 px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/20 focus-visible:ring-offset-2 text-white appearance-none cursor-pointer">
                <option value="" className="bg-[#0D0D0D]">Selecione um serviço</option>
                {categories.map(cat => (
                  <option key={cat} value={cat.toLowerCase()} className="bg-[#0D0D0D]">{cat}</option>
                ))}
              </select>
            </div>
            
            <div className="flex flex-col gap-2">
              <Label className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold">Mensagem</Label>
              <Textarea placeholder="Como podemos ajudar?" />
            </div>
            
            <Button className="w-full h-14 font-extrabold uppercase tracking-[0.2em] text-sm group relative overflow-hidden" type="button">
              <span className="relative z-10">Enviar Mensagem</span>
              <motion.div 
                className="absolute inset-0 bg-zinc-200 translate-y-full group-hover:translate-y-0 transition-transform duration-300"
              />
            </Button>
          </form>
        </ContactCard>
      </div>
    </section>
  );
};

export default function App() {
  return (
    <main className="font-sans bg-black selection:bg-white selection:text-black">
      <Navbar />
      <Hero />
      <Services />
      <Portfolio />
      <About />
      <Contact />
      <Footer />
    </main>
  );
}

