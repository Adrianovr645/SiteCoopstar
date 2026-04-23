import { Truck, Clock, MapPin, ShieldCheck } from 'lucide-react';
import AnimatedSection from '../ui/AnimatedSection';
import { ABOUT_TEXT, STATS } from '../../data/content';

const FEATURES = [
  { icon: Truck,       title: 'Frota Dedicada',   desc: 'Entregadores próprios, treinados e identificados.' },
  { icon: Clock,       title: 'Pontualidade',      desc: 'Comprometidos com prazo e eficiência.' },
  { icon: MapPin,      title: 'Cobertura Total',   desc: 'SP Capital + toda a Região Metropolitana.' },
  { icon: ShieldCheck, title: 'Segurança',         desc: 'Rastreamento e responsabilidade em cada entrega.' },
];

export default function About() {
  return (
    <section
      id="quem-somos"
      className="section-padding bg-slate-900"
      aria-labelledby="about-title"
    >
      <div className="container-max">
        {/* Header */}
        <AnimatedSection className="text-center mb-16">
          <span className="inline-block px-3 py-1 rounded-full bg-brand-600/20 border border-brand-600/30 text-brand-300 text-xs font-semibold uppercase tracking-widest mb-4">
            Sobre Nós
          </span>
          <h2 id="about-title" className="section-title">
            Mais de 9 anos entregando{' '}
            <span className="gradient-text">confiança</span>
          </h2>
          <p className="section-subtitle mx-auto">
            Conheça a empresa que agiliza os processos do seu negócio todos os dias.
          </p>
        </AnimatedSection>

        {/* Stats row */}
        <AnimatedSection delay={0.1}>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-16">
            {STATS.map((stat, i) => (
              <div
                key={i}
                className="card-glass p-6 text-center hover:border-sky-500/40 hover:bg-slate-800/80 transition-all duration-300 group"
              >
                <p className="text-4xl font-black text-sky-400 group-hover:scale-110 transition-transform duration-300">
                  {stat.value}
                </p>
                <p className="text-slate-400 text-sm mt-2">{stat.label}</p>
              </div>
            ))}
          </div>
        </AnimatedSection>

        {/* Content grid */}
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Text block */}
          <AnimatedSection direction="left">
            <div className="space-y-5">
              {ABOUT_TEXT.map((paragraph, i) => (
                <p
                  key={i}
                  className="text-slate-300 leading-relaxed text-base"
                >
                  {paragraph}
                </p>
              ))}

              <div className="mt-8">
                <a
                  href="#contato"
                  onClick={(e) => {
                    e.preventDefault();
                    document.querySelector('#contato')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="btn-primary inline-flex"
                >
                  Faça seu Cadastro
                </a>
              </div>
            </div>
          </AnimatedSection>

          {/* Feature cards */}
          <AnimatedSection direction="right">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {FEATURES.map(({ icon: Icon, title, desc }, i) => (
                <div
                  key={i}
                  className="card-glass p-5 hover:border-sky-500/40 hover:bg-slate-800/80 transition-all duration-300 group cursor-default"
                >
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-brand-600 to-sky-600 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform duration-300">
                    <Icon className="w-5 h-5 text-white" />
                  </div>
                  <h3 className="text-white font-semibold text-sm mb-1">{title}</h3>
                  <p className="text-slate-400 text-xs leading-relaxed">{desc}</p>
                </div>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
