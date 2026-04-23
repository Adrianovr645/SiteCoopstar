import { motion } from 'framer-motion';
import { PhoneCall, MapPin, Bike, CheckCircle2 } from 'lucide-react';
import AnimatedSection from '../ui/AnimatedSection';
import { HOW_IT_WORKS } from '../../data/content';

const ICON_MAP: Record<string, React.ElementType> = {
  PhoneCall,
  MapPin,
  Bike,
  CheckCircle2,
};

export default function HowItWorks() {
  return (
    <section
      id="como-funciona"
      className="section-padding bg-slate-950"
      aria-labelledby="how-title"
    >
      <div className="container-max">
        {/* Header */}
        <AnimatedSection className="text-center mb-16">
          <span className="inline-block px-3 py-1 rounded-full bg-sky-500/15 border border-sky-500/30 text-sky-300 text-xs font-semibold uppercase tracking-widest mb-4">
            Processo de Trabalho
          </span>
          <h2 id="how-title" className="section-title">
            Simples, rápido e{' '}
            <span className="gradient-text">sem complicação</span>
          </h2>
          <p className="section-subtitle mx-auto">
            Da solicitação à confirmação de entrega em 4 passos.
          </p>
        </AnimatedSection>

        {/* Steps */}
        <div className="relative">
          {/* Connecting line (desktop) */}
          <div
            className="hidden lg:block absolute top-10 left-[calc(12.5%+1.75rem)] right-[calc(12.5%+1.75rem)] h-px bg-gradient-to-r from-transparent via-brand-600/50 to-transparent"
            aria-hidden="true"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {HOW_IT_WORKS.map((step, i) => {
              const Icon = ICON_MAP[step.icon] ?? CheckCircle2;
              return (
                <motion.div
                  key={step.step}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.5, delay: i * 0.12, ease: 'easeOut' }}
                  className="flex flex-col items-center text-center group"
                >
                  {/* Icon circle */}
                  <div className="relative mb-6">
                    <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-brand-700 to-sky-600 flex items-center justify-center shadow-xl shadow-brand-900/50 group-hover:scale-110 group-hover:shadow-sky-500/30 transition-all duration-300">
                      <Icon className="w-9 h-9 text-white" />
                    </div>
                    {/* Step number badge */}
                    <span className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-accent-500 text-white text-xs font-black flex items-center justify-center shadow-lg">
                      {step.step}
                    </span>
                  </div>

                  <h3 className="text-white font-bold text-lg mb-2 group-hover:text-sky-300 transition-colors">
                    {step.title}
                  </h3>
                  <p className="text-slate-400 text-sm leading-relaxed max-w-[220px]">
                    {step.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Bottom CTA */}
        <AnimatedSection delay={0.3} className="mt-16 text-center">
          <div className="inline-flex flex-col sm:flex-row items-center gap-4 px-8 py-6 rounded-2xl card-glass border-brand-600/30">
            <p className="text-slate-300 text-sm">
              Pronto para começar? Fale com nossa equipe agora mesmo.
            </p>
            <button
              onClick={() => document.querySelector('#contato')?.scrollIntoView({ behavior: 'smooth' })}
              className="btn-primary whitespace-nowrap"
            >
              Solicitar Entrega
            </button>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
