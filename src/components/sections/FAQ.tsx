import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, HelpCircle } from 'lucide-react';
import AnimatedSection from '../ui/AnimatedSection';
import { FAQ_ITEMS } from '../../data/content';

export default function FAQ() {
  const [openIdx, setOpenIdx] = useState<number | null>(null);

  const toggle = (i: number) => setOpenIdx(openIdx === i ? null : i);

  return (
    <section
      id="faq"
      className="section-padding bg-slate-900"
      aria-labelledby="faq-title"
    >
      <div className="container-max">
        {/* Header */}
        <AnimatedSection className="text-center mb-16">
          <span className="inline-block px-3 py-1 rounded-full bg-brand-600/20 border border-brand-600/30 text-brand-300 text-xs font-semibold uppercase tracking-widest mb-4">
            Dúvidas Frequentes
          </span>
          <h2 id="faq-title" className="section-title">
            Perguntas <span className="gradient-text">frequentes</span>
          </h2>
          <p className="section-subtitle mx-auto">
            Tudo o que você precisa saber antes de contratar nosso serviço.
          </p>
        </AnimatedSection>

        {/* Accordion */}
        <div className="max-w-3xl mx-auto space-y-3">
          {FAQ_ITEMS.map((item, i) => {
            const isOpen = openIdx === i;
            return (
              <AnimatedSection key={i} delay={i * 0.07}>
                <div
                  className={`card-glass overflow-hidden transition-all duration-300 ${
                    isOpen ? 'border-sky-500/50 shadow-lg shadow-sky-500/10' : 'hover:border-slate-600/70'
                  }`}
                >
                  <button
                    onClick={() => toggle(i)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-answer-${i}`}
                    id={`faq-question-${i}`}
                    className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left"
                  >
                    <div className="flex items-center gap-3">
                      <HelpCircle
                        className={`w-5 h-5 flex-shrink-0 transition-colors duration-200 ${
                          isOpen ? 'text-sky-400' : 'text-slate-500'
                        }`}
                      />
                      <span
                        className={`font-semibold text-sm sm:text-base transition-colors duration-200 ${
                          isOpen ? 'text-sky-300' : 'text-white'
                        }`}
                      >
                        {item.question}
                      </span>
                    </div>
                    <motion.div
                      animate={{ rotate: isOpen ? 180 : 0 }}
                      transition={{ duration: 0.25 }}
                      className="flex-shrink-0"
                    >
                      <ChevronDown
                        className={`w-5 h-5 transition-colors ${
                          isOpen ? 'text-sky-400' : 'text-slate-500'
                        }`}
                      />
                    </motion.div>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={`faq-answer-${i}`}
                        role="region"
                        aria-labelledby={`faq-question-${i}`}
                        key="answer"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: 'easeInOut' }}
                        className="overflow-hidden"
                      >
                        <div className="px-6 pb-5 pl-14">
                          <p className="text-slate-400 text-sm leading-relaxed">
                            {item.answer}
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </AnimatedSection>
            );
          })}
        </div>

        {/* Bottom nudge */}
        <AnimatedSection delay={0.3} className="mt-12 text-center">
          <p className="text-slate-500 text-sm">
            Não encontrou o que procura?{' '}
            <button
              onClick={() => document.querySelector('#contato')?.scrollIntoView({ behavior: 'smooth' })}
              className="text-sky-400 hover:text-sky-300 font-medium underline underline-offset-2 transition-colors"
            >
              Fale conosco
            </button>
          </p>
        </AnimatedSection>
      </div>
    </section>
  );
}
