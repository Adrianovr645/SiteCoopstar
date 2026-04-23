import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Phone, ArrowRight } from 'lucide-react';

const SLIDES = [
  { src: '/images/img1.jpg', alt: 'Moto frete em São Paulo' },
  { src: '/images/img2.jpg', alt: 'Entrega rápida de documentos' },
  { src: '/images/img3.jpg', alt: 'Serviços de coleta e entrega' },
  { src: '/images/img4.jpg', alt: 'Coopstar Express na cidade' },
];

export default function Hero() {
  const [current, setCurrent] = useState(0);
  const [loaded, setLoaded]   = useState<boolean[]>(new Array(SLIDES.length).fill(false));

  const next = useCallback(() => {
    setCurrent((c) => (c + 1) % SLIDES.length);
  }, []);

  useEffect(() => {
    const timer = setInterval(next, 5000);
    return () => clearInterval(timer);
  }, [next]);

  const handleImageLoad = (idx: number) => {
    setLoaded((prev) => {
      const updated = [...prev];
      updated[idx] = true;
      return updated;
    });
  };

  const scrollToServices = () => {
    document.querySelector('#servicos')?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToContact = () => {
    document.querySelector('#contato')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="inicio"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      aria-label="Seção inicial - Coopstar Express"
    >
      {/* Background slides */}
      <div className="absolute inset-0 z-0" aria-hidden="true">
        <AnimatePresence mode="sync">
          <motion.div
            key={current}
            initial={{ opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2, ease: 'easeInOut' }}
            className="absolute inset-0"
          >
            {/* Skeleton loader */}
            {!loaded[current] && (
              <div className="absolute inset-0 bg-slate-800 animate-pulse" />
            )}
            <img
              src={SLIDES[current].src}
              alt={SLIDES[current].alt}
              className={`w-full h-full object-cover transition-opacity duration-700 ${
                loaded[current] ? 'opacity-100' : 'opacity-0'
              }`}
              loading={current === 0 ? 'eager' : 'lazy'}
              onLoad={() => handleImageLoad(current)}
            />
          </motion.div>
        </AnimatePresence>

        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-slate-900/80 via-slate-900/60 to-slate-900/90" />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-900/60 via-transparent to-transparent" />
      </div>

      {/* Slide dots */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex gap-2" aria-label="Slides do banner">
        {SLIDES.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            aria-label={`Slide ${i + 1}`}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              i === current ? 'w-8 bg-sky-400' : 'w-1.5 bg-slate-500 hover:bg-slate-300'
            }`}
          />
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-sky-500/15 border border-sky-500/30 text-sky-300 text-sm font-medium mb-6"
        >
          <span className="w-2 h-2 rounded-full bg-sky-400 animate-pulse" />
          Operando 24h · São Paulo e Grande SP
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.7 }}
          className="text-4xl sm:text-5xl lg:text-7xl font-extrabold text-white leading-tight tracking-tight text-balance"
        >
          Sua Entrega,{' '}
          <span className="bg-gradient-to-r from-sky-400 via-brand-300 to-sky-300 bg-clip-text text-transparent">
            No Tempo Certo.
          </span>
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="mt-6 text-lg sm:text-xl text-slate-300 max-w-2xl mx-auto leading-relaxed"
        >
          Especialistas em moto frete há mais de{' '}
          <span className="text-white font-semibold">9 anos</span>. Agilidade e
          confiança para documentos, delivery e muito mais.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.65, duration: 0.6 }}
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <button
            onClick={scrollToContact}
            className="btn-primary text-base px-8 py-4 rounded-xl shadow-xl shadow-accent-500/30"
          >
            <Phone className="w-5 h-5" />
            Solicitar Entrega
          </button>
          <button
            onClick={scrollToServices}
            className="btn-secondary text-base px-8 py-4 rounded-xl"
          >
            Nossos Serviços
            <ArrowRight className="w-4 h-4" />
          </button>
        </motion.div>

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="mt-16 grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-2xl mx-auto"
        >
          {[
            { value: '9+',    label: 'Anos' },
            { value: '24/7',  label: 'Disponível' },
            { value: 'SP',    label: 'Capital' },
            { value: 'RMSP',  label: 'Grande SP' },
          ].map((stat) => (
            <div
              key={stat.label}
              className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl px-4 py-3"
            >
              <p className="text-2xl font-bold text-sky-400">{stat.value}</p>
              <p className="text-xs text-slate-400 mt-0.5">{stat.label}</p>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.button
        onClick={scrollToServices}
        aria-label="Rolar para baixo"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 8, 0] }}
        transition={{ delay: 1.2, duration: 2, repeat: Infinity }}
        className="absolute bottom-20 left-1/2 -translate-x-1/2 z-20 text-slate-400 hover:text-white transition-colors"
      >
        <ChevronDown className="w-6 h-6" />
      </motion.button>
    </section>
  );
}
