import { useState } from 'react';
import { motion } from 'framer-motion';
import type { Variants } from 'framer-motion';
import { Bike, PackageCheck, MapPinned, Tag, ArrowRight } from 'lucide-react';
import AnimatedSection from '../ui/AnimatedSection';
import PriceModal from '../ui/PriceModal';
import { SERVICES } from '../../data/content';

const ICON_MAP: Record<string, React.ElementType> = {
  Bike,
  PackageCheck,
  MapPinned,
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, delay: i * 0.15, ease: "easeOut" },
  }),
};

export default function Services() {
  const [priceOpen, setPriceOpen] = useState(false);

  return (
    <section
      id="servicos"
      className="section-padding bg-gradient-to-b from-slate-900 via-slate-900 to-slate-950"
      aria-labelledby="services-title"
    >
      <div className="container-max">
        {/* Header */}
        <AnimatedSection className="text-center mb-16">
          <span className="inline-block px-3 py-1 rounded-full bg-accent-500/15 border border-accent-500/30 text-accent-400 text-xs font-semibold uppercase tracking-widest mb-4">
            O que fazemos
          </span>
          <h2 id="services-title" className="section-title">
            Soluções sob medida para{' '}
            <span className="gradient-text">cada entrega</span>
          </h2>
          <p className="section-subtitle mx-auto">
            Do documento urgente ao delivery recorrente — temos o serviço certo para o seu negócio.
          </p>
        </AnimatedSection>

        {/* Cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {SERVICES.map((service, i) => {
            const Icon = ICON_MAP[service.icon] ?? Bike;
            return (
              <motion.article
                key={service.id}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-60px' }}
                variants={cardVariants}
                className="group relative card-glass p-7 flex flex-col hover:border-sky-500/50 hover:shadow-xl hover:shadow-sky-500/10 transition-all duration-300 cursor-default"
              >
                {/* Glow accent */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-sky-500/5 to-brand-600/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" aria-hidden="true" />

                {/* Icon */}
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-brand-600 to-sky-500 flex items-center justify-center mb-5 shadow-lg shadow-brand-600/30 group-hover:scale-110 group-hover:shadow-sky-500/30 transition-all duration-300">
                  <Icon className="w-7 h-7 text-white" />
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-sky-300 transition-colors">
                  {service.title}
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed flex-1">
                  {service.description}
                </p>

                {/* Tags */}
                <div className="mt-5 flex flex-wrap gap-2">
                  {service.tags.map((tag) => (
                    <span
                      key={tag}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-slate-700/70 text-slate-300 text-xs font-medium"
                    >
                      <Tag className="w-3 h-3 text-sky-400" />
                      {tag}
                    </span>
                  ))}
                </div>

                {/* CTA */}
                {service.hasPriceTable ? (
                  <button
                    onClick={() => setPriceOpen(true)}
                    className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-sky-400 hover:text-sky-300 transition-colors group/btn"
                    aria-label="Ver tabela de preços"
                  >
                    Ver Tabela de Preços
                    <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                  </button>
                ) : (
                  <button
                    onClick={() => document.querySelector('#contato')?.scrollIntoView({ behavior: 'smooth' })}
                    className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-sky-400 hover:text-sky-300 transition-colors group/btn"
                  >
                    Solicitar Agora
                    <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                  </button>
                )}
              </motion.article>
            );
          })}
        </div>
      </div>

      <PriceModal isOpen={priceOpen} onClose={() => setPriceOpen(false)} />
    </section>
  );
}
