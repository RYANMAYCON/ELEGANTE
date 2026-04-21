/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'framer-motion';
import { 
  Truck, 
  ShieldCheck, 
  Clock, 
  MapPin, 
  ChevronRight, 
  Instagram, 
  Facebook, 
  Phone,
  Package,
  Home,
  ArrowUpRight,
  Star,
  Trash2,
  Box,
  Globe,
  Navigation,
  Heart,
  Maximize2 as Maximize
} from 'lucide-react';
import { cn } from './lib/utils';

gsap.registerPlugin(ScrollTrigger);

const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex justify-center p-6">
      <div className="glass flex items-center gap-8 px-8 py-4 rounded-full max-sm:px-4 max-sm:gap-4 transition-all duration-300 hover:scale-[1.02]">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-luxury-gold rounded-full flex items-center justify-center">
            <Truck className="w-5 h-5 text-black" />
          </div>
          <span className="font-header font-bold tracking-tight text-xl max-sm:hidden">
            ELEGANTE
          </span>
        </div>
        <div className="flex gap-6 max-sm:hidden">
          {['Serviços', 'Diferenciais', 'Depoimentos', 'Contato'].map((item) => (
            <a 
              key={item} 
              href={`#${item.toLowerCase()}`} 
              className="text-sm font-medium text-white/70 hover:text-white transition-colors"
            >
              {item}
            </a>
          ))}
        </div>
        <a 
          href="https://wa.me/5517981362994?text=Olá,%20gostaria%20de%20solicitar%20um%20orçamento%20para%20minha%20mudança%20com%20a%20Elegante%20Fretes%20e%20Transporte." 
          target="_blank" 
          rel="noreferrer"
          className="bg-white text-black px-6 py-2 rounded-full text-sm font-bold hover:bg-luxury-gold transition-colors duration-300"
        >
          Orçamento
        </a>
      </div>
    </nav>
  );
};

const Hero = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.hero-element', {
        y: 60,
        opacity: 0,
        duration: 1.2,
        stagger: 0.2,
        ease: 'power4.out'
      });

      gsap.to('.hero-bg', {
        scale: 1.1,
        duration: 20,
        repeat: -1,
        yoyo: true,
        ease: 'none'
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      {/* Background with imersive overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1519003722824-192d992a6058?auto=format&fit=crop&q=80&w=1920" 
          alt="Luxury Logistics" 
          className="hero-bg w-full h-full object-cover brightness-[0.4]"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-luxury-black via-transparent to-luxury-black/30" />
      </div>

      <div className="container relative z-10 mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-1.5 backdrop-blur-md"
        >
          <span className="h-2 w-2 rounded-full bg-luxury-gold animate-pulse" />
          <span className="text-xs font-bold uppercase tracking-widest text-white/80">
            Transporte de Alto Padrão
          </span>
        </motion.div>
        
        <h1 ref={headlineRef} className="hero-element mb-6 font-header text-7xl font-bold leading-[0.9] tracking-tighter text-white sm:text-8xl md:text-9xl">
          PRECISÃO EM <br /> <span className="text-luxury-gold italic">CADA DETALHE.</span>
        </h1>
        
        <p className="hero-element mx-auto mb-10 max-w-2xl text-lg text-white/70 md:text-xl font-light">
          A Elegante Fretes e Transporte redefine a logística de mudanças com exclusividade, 
          cuidado extremo e a dedicação que seus bens mais preciosos merecem.
        </p>
        
        <div className="hero-element flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
          <a 
            href="https://wa.me/5517981362994?text=Olá,%20gostaria%20de%20solicitar%20um%20orçamento%20para%20minha%20mudança%20com%20a%20Elegante%20Fretes%20e%20Transporte." 
            target="_blank" 
            rel="noreferrer"
            className="group relative flex h-14 items-center justify-center gap-3 rounded-full bg-luxury-gold px-10 text-lg font-bold text-black transition-all hover:pr-12"
          >
            Solicitar Orçamento
            <ChevronRight className="absolute right-4 opacity-0 transition-all group-hover:opacity-100" />
          </a>
          <a 
            href="#serviços"
            className="flex h-14 items-center justify-center gap-2 rounded-full border border-white/20 bg-white/5 px-10 text-lg font-medium backdrop-blur-sm transition-all hover:bg-white/10"
          >
            Ver Serviços
          </a>
        </div>
      </div>

      {/* Hero Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce opacity-40">
        <div className="h-12 w-6 rounded-full border-2 border-white flex justify-center pt-2">
          <div className="h-2 w-1 bg-white rounded-full" />
        </div>
      </div>
    </section>
  );
};

const AuthorityStrip = () => {
  const marqueeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const marquee = marqueeRef.current;
    if (!marquee) return;

    const scrollWidth = marquee.scrollWidth;
    const duration = 40;

    const anim = gsap.to(marquee, {
      x: `-${scrollWidth / 2}px`,
      duration: duration,
      ease: "none",
      repeat: -1,
    });

    return () => anim.kill();
  }, []);

  const brands = [
    { main: "BM+", sub: "Barretos Master" },
    { main: "LOGS", sub: "Logística Premium" },
    { main: "LUXU", sub: "Marketplace Exclusivo" },
    { main: "PREC", sub: "Serviços de Precisão" },
    { main: "ELGT", sub: "Elegância Certificada" },
    { main: "SAFE", sub: "Segurança Absoluta" },
  ];

  return (
    <div className="border-y border-white/10 bg-white/[0.01] py-16 overflow-hidden relative">
      {/* Gradient Overlays for smooth edges */}
      <div className="absolute inset-y-0 left-0 w-40 bg-gradient-to-r from-luxury-black to-transparent z-10 hidden md:block" />
      <div className="absolute inset-y-0 right-0 w-40 bg-gradient-to-l from-luxury-black to-transparent z-10 hidden md:block" />

      <div ref={marqueeRef} className="flex whitespace-nowrap items-center w-max">
        {[...brands, ...brands].map((brand, i) => (
          <div key={i} className="flex flex-col items-center px-16 group cursor-default">
            <span className="text-4xl font-header font-black text-white/20 tracking-[0.2em] transition-all duration-700 group-hover:text-luxury-gold group-hover:scale-110">
              {brand.main}
            </span>
            <span className="text-[10px] uppercase tracking-[0.4em] mt-2 text-white/10 transition-all duration-700 group-hover:text-white/40">
              {brand.sub}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

const BentoSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.bento-item', {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
        },
        y: 40,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: 'power3.out'
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="diferenciais" ref={sectionRef} className="py-24">
      <div className="container mx-auto px-6">
        <div className="mb-16 flex flex-col items-start gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <span className="mb-4 inline-block text-xs font-bold uppercase tracking-[0.3em] text-luxury-gold">
              Nossos Diferenciais
            </span>
            <h2 className="text-5xl font-header font-bold md:text-6xl text-white">
              SISTEMA <br /> DE EXCELÊNCIA.
            </h2>
          </div>
          <p className="max-w-md text-white/50">
            Utilizamos as técnicas mais modernas de embalagem e movimentação para garantir a integridade absoluta dos seus pertences.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:grid-rows-2 h-auto md:h-[700px]">
          {/* Main Card */}
          <div className="bento-item bento-card flex flex-col justify-between group md:col-span-8 md:row-span-2">
            <div className="absolute inset-0 z-0 opacity-20 grayscale transition-all group-hover:scale-105 group-hover:opacity-40 group-hover:grayscale-0">
               <img 
                src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1200" 
                alt="Modern Living" 
                className="h-full w-full object-cover"
                referrerPolicy="no-referrer"
               />
            </div>
            <div className="relative z-10">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 backdrop-blur-md">
                <ShieldCheck className="text-luxury-gold" />
              </div>
              <h3 className="mb-2 text-3xl font-header font-bold text-white">Segurança Total e Rastreamento</h3>
              <p className="max-w-md text-white/60">Sua mudança é monitorada 24h por dia via GPS e protegida por um dos seguros mais abrangentes do mercado nacional.</p>
            </div>
            <button className="relative z-10 mt-8 flex w-fit items-center gap-2 rounded-full bg-white/10 px-6 py-3 text-sm font-bold backdrop-blur-md transition-all hover:bg-white hover:text-black">
              Conhecer Tecnologia <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>

          {/* Small Card 1 */}
          <div className="bento-item bento-card group flex flex-col justify-center md:col-span-4">
             <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-luxury-gold/20">
                <Clock className="w-5 h-5 text-luxury-gold" />
             </div>
             <h4 className="mb-2 text-xl font-header font-bold text-white">Pontualidade Britânica</h4>
             <p className="text-sm text-white/50">Comprometimento rigoroso com cronogramas. Entregamos exatamente no horário acordado.</p>
          </div>

          {/* Small Card 2 */}
          <div className="bento-item bento-card group flex flex-col justify-center md:col-span-4">
             <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-white/10">
                <Package className="w-5 h-5 text-white/80" />
             </div>
             <h4 className="mb-2 text-xl font-header font-bold text-white">Double Protection</h4>
             <p className="text-sm text-white/50">Camadas triplas de proteção para móveis sensíveis, cristais e obras de arte de alto valor.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

const ServicesSection = () => {
    const services = [
        {
            id: '01',
            title: 'Mudança Local',
            desc: 'Agilidade e cuidado supremo para mudanças dentro da mesma cidade ou região metropolitana.',
            icon: Home
        },
        {
            id: '02',
            title: 'Mudança no Mesmo Estado',
            desc: 'Logística otimizada para trânsito regional, garantindo a chegada segura em qualquer destino estadual.',
            icon: Navigation
        },
        {
            id: '03',
            title: 'Longas Distâncias',
            desc: 'Especialistas em mudanças interestaduais com monitoramento em tempo real e rotas seguras.',
            icon: Globe
        },
        {
            id: '04',
            title: 'Encaixotamento VIP',
            desc: 'Serviço completo de embalagem técnica com materiais de primeira linha para total preservação.',
            icon: Box
        },
        {
            id: '05',
            title: 'Itens de Grande Porte',
            desc: 'Equipamentos e técnicas especiais para movimentação de pianos, cofres e mobiliários volumosos.',
            icon: Maximize
        },
        {
            id: '06',
            title: 'Descarte Sustentável',
            desc: 'Gestão responsável e adequada de resíduos e descartes gerados durante o processo de mudança.',
            icon: Trash2
        }
    ];

    return (
        <section id="serviços" className="bg-luxury-dark-gray py-24 border-y border-white/5">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
                    {services.map((service) => (
                        <div key={service.id} className="group relative">
                            <span className="text-6xl font-header font-black text-white/[0.03] absolute -top-8 -left-4 transition-all group-hover:text-luxury-gold/10 group-hover:translate-x-2">
                                {service.id}
                            </span>
                            <div className="relative z-10">
                                <service.icon className="w-8 h-8 text-luxury-gold mb-6" />
                                <h3 className="text-2xl font-header font-bold mb-4 text-white group-hover:text-luxury-gold transition-colors">
                                    {service.title}
                                </h3>
                                <p className="text-white/50 leading-relaxed font-light">
                                    {service.desc}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

const Testimonials = () => {
    return (
        <section id="depoimentos" className="py-24 relative overflow-hidden">
             {/* Decorative Background Element */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-luxury-gold/5 rounded-full blur-[120px] pointer-events-none" />

            <div className="container mx-auto px-6 relative z-10">
                <div className="text-center mb-16">
                    <h2 className="text-5xl font-header font-bold mb-6">OPINIÕES DE <span className="text-luxury-gold">QUEM CONFIA.</span></h2>
                    <div className="flex justify-center gap-1">
                        {[1, 2, 3, 4, 5].map((i) => <Star key={i} className="w-5 h-5 fill-luxury-gold text-luxury-gold" />)}
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                    <div className="glass p-10 rounded-[40px] border-white/10 relative">
                        <p className="text-[1.35rem] italic text-white/90 leading-[1.8] font-light mb-8">
                            "A mudança da nossa casa foi feita com uma maestria que eu nunca tinha visto. A equipe é extremamente educada e cuidadosa com cada detalhe. Vale cada centavo pela paz de espírito."
                        </p>
                        <hr className="border-white/10 mb-6" />
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center font-bold">RM</div>
                            <div>
                                <p className="font-black text-lg">Ricardo Mendonça</p>
                                <p className="text-xs text-luxury-gold uppercase tracking-widest">Empresário | Barretos SP</p>
                            </div>
                        </div>
                    </div>
                    <div className="glass p-10 rounded-[40px] border-white/10 relative">
                        <p className="text-[1.35rem] italic text-white/90 leading-[1.8] font-light mb-8">
                            "Mudar de estado sempre foi um pesadelo, até contratarmos a Elegante. Tudo chegou impecável, montado e organizado. Atendimento rápido e muito eficiente."
                        </p>
                        <hr className="border-white/10 mb-6" />
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center font-bold">AL</div>
                            <div>
                                <p className="font-black text-lg">Ana Luísa Borges</p>
                                <p className="text-xs text-luxury-gold uppercase tracking-widest">Arquiteta | São Paulo SP</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

const ContactCTA = () => {
    return (
        <section id="contato" className="py-24 container mx-auto px-6">
            <div className="glass relative overflow-hidden rounded-[60px] p-12 md:p-24 text-center border-luxury-gold/20">
                <div className="absolute inset-0 bg-gradient-to-br from-luxury-gold/10 via-transparent to-transparent opacity-50" />
                <div className="relative z-10 flex flex-col items-center">
                    <h2 className="text-5xl font-header font-bold mb-8 md:text-7xl leading-tight">VAMOS PLANEJAR SUA <br /> PRÓXIMA MUDANÇA?</h2>
                    <p className="text-xl text-white/60 mb-12 max-w-xl font-light">Atendimento personalizado via WhatsApp disponível 24 horas. Receba seu orçamento sem compromisso em poucos minutos.</p>
                    <a 
                        href="https://wa.me/5517981362994?text=Olá,%20gostaria%20de%20solicitar%20um%20orçamento%20personalizado." 
                        target="_blank" 
                        rel="noreferrer"
                        className="flex items-center gap-3 bg-white text-black px-12 py-5 rounded-full text-xl font-bold hover:bg-luxury-gold hover:scale-105 transition-all shadow-[0_0_40px_rgba(255,255,255,0.1)] active:scale-95"
                    >
                        <Phone className="w-6 h-6" /> Orçamento via WhatsApp
                    </a>
                    <p className="mt-8 text-sm text-white/30 uppercase tracking-[0.3em]">Atendimento VIP Barretos e Região</p>
                </div>
            </div>
        </section>
    );
};

const Footer = () => {
    const mapUrl = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m12!1m3!1d3731.815!2d-48.5689025!3d-20.5510617!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94bb8fc917bbfd07%3A0xd64981c5e47d06ea!2sElegante%20Fretes%20e%20Transporte!5e0!3m2!1spt-BR!2sbr!4v1713725000000!5m2!1spt-BR!2sbr";
    const externalMapUrl = "https://maps.app.goo.gl/nWHiYzDdVGe7v15u5";
    
    return (
        <footer className="border-t border-white/5 py-20 bg-luxury-dark-gray/30">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-16 px-2">
                    <div className="lg:col-span-4 max-w-sm">
                        <div className="flex items-center gap-2 mb-6">
                            <div className="w-8 h-8 bg-luxury-gold rounded-full flex items-center justify-center">
                                <Truck className="w-5 h-5 text-black" />
                            </div>
                            <span className="font-header font-bold tracking-tight text-xl">ELEGANTE</span>
                        </div>
                        <a 
                            href={externalMapUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="text-white/40 text-sm leading-relaxed mb-6 block hover:text-luxury-gold transition-colors font-light"
                        >
                            R. Cecap- Dezoito, 204 - Barretos - SP, 14784-258. <br />
                            Benedito Realino Corrêa. <br />
                            Especialistas em logística de luxo para quem não abre mão do cuidado.
                        </a>
                        <div className="flex gap-4 mb-8">
                            <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white/50 hover:text-white transition-colors">
                                <Instagram className="w-5 h-5" />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white/50 hover:text-white transition-colors">
                                <Facebook className="w-5 h-5" />
                            </a>
                        </div>
                        <div className="grid grid-cols-2 gap-8 pr-4">
                             <div>
                                <p className="text-[10px] font-bold uppercase tracking-widest text-luxury-gold mb-4">Navegação</p>
                                <ul className="space-y-3 text-xs text-white/40">
                                    <li><a href="#" className="hover:text-white transition-colors">Início</a></li>
                                    <li><a href="#serviços" className="hover:text-white transition-colors">Serviços</a></li>
                                    <li><a href="#diferenciais" className="hover:text-white transition-colors">Expertise</a></li>
                                </ul>
                            </div>
                            <div>
                                <p className="text-[10px] font-bold uppercase tracking-widest text-luxury-gold mb-4">Contato</p>
                                <ul className="space-y-3 text-xs text-white/40">
                                    <li className="flex items-center gap-2 whitespace-nowrap"><Phone className="w-3 h-3 text-luxury-gold" /> (17) 98136-2994</li>
                                    <li className="flex items-center gap-2 whitespace-nowrap"><MapPin className="w-3 h-3 text-luxury-gold" /> Barretos, SP</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                    
                    {/* Integrated Map in Footer */}
                    <div className="lg:col-span-8 h-[350px] md:h-[400px] rounded-[32px] overflow-hidden glass p-1 shadow-2xl relative group">
                        <div className="absolute top-4 right-4 z-20">
                            <a 
                                href={externalMapUrl}
                                target="_blank"
                                rel="noreferrer"
                                className="glass px-4 py-2 rounded-full text-[10px] font-bold uppercase tracking-widest flex items-center gap-2 hover:bg-white hover:text-black transition-all"
                            >
                                Ver no Maps <ArrowUpRight className="w-3 h-3" />
                            </a>
                        </div>
                        <iframe 
                            src={mapUrl}
                            className="w-full h-full rounded-[28px] grayscale opacity-80 contrast-110 transition-all duration-700 group-hover:opacity-100 group-hover:grayscale-0"
                            style={{ border: 0 }}
                            allowFullScreen={true}
                            loading="lazy" 
                            referrerPolicy="no-referrer-when-downgrade"
                        />
                    </div>
                </div>

                <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] uppercase tracking-[0.2em] text-white/20">
                    <p>&copy; 2026 Elegante Fretes e Transporte. Todos os direitos reservados.</p>
                    <p className="flex items-center gap-2 bg-white/5 px-4 py-1 rounded-full">Sempre Elegante <Heart className="w-2.5 h-2.5 text-luxury-gold" /></p>
                </div>
            </div>
        </footer>
    );
};

const FloatingWhatsApp = () => {
    return (
        <a 
            href="https://wa.me/5517981362994?text=Olá,%20gostaria%20de%20um%20orçamento." 
            target="_blank" 
            rel="noreferrer"
            className="fixed bottom-8 right-8 z-[100] flex h-16 w-16 items-center justify-center rounded-full bg-[#25D366] text-white shadow-2xl transition-transform hover:scale-110 active:scale-95"
        >
            <Phone className="h-8 w-8" />
            <span className="absolute -top-2 -left-2 flex h-6 w-6">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
                <span className="relative inline-flex rounded-full h-6 w-6 bg-white text-black items-center justify-center text-[10px] font-bold">1</span>
            </span>
        </a>
    );
};

export default function App() {
  return (
    <div className="min-h-screen selection:bg-luxury-gold/50">
      <Navbar />
      <Hero />
      <AuthorityStrip />
      <BentoSection />
      <ServicesSection />
      <Testimonials />
      <ContactCTA />
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
