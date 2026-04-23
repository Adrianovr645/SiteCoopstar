import { motion, AnimatePresence } from 'framer-motion';
import { X, Table, ExternalLink } from 'lucide-react';
import { PRICE_TABLE_ROWS } from '../../data/content';

interface PriceModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function PriceModal({ isOpen, onClose }: PriceModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm"
            onClick={onClose}
            aria-hidden="true"
          />

          {/* Modal */}
          <motion.div
            key="modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-title"
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 20 }}
            transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none"
          >
            <div className="pointer-events-auto w-full max-w-lg bg-slate-800 border border-slate-700 rounded-2xl shadow-2xl shadow-black/50 overflow-hidden">
              {/* Header */}
              <div className="flex items-center justify-between px-6 py-4 border-b border-slate-700 bg-slate-800/80">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-600 to-sky-600 flex items-center justify-center">
                    <Table className="w-4 h-4 text-white" />
                  </div>
                  <h2 id="modal-title" className="text-white font-semibold">
                    Tabela de Preços — Grande SP
                  </h2>
                </div>
                <button
                  onClick={onClose}
                  aria-label="Fechar tabela de preços"
                  className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-700 transition-all"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Body */}
              <div className="p-6">
                <p className="text-slate-400 text-sm mb-6">
                  Valores estimados para entregas na Região Metropolitana de São Paulo. Entre em contato para um orçamento personalizado.
                </p>

                <div className="overflow-hidden rounded-xl border border-slate-700">
                  <table className="w-full text-sm" aria-label="Tabela de preços por região">
                    <thead>
                      <tr className="bg-slate-700/60">
                        <th className="px-4 py-3 text-left text-slate-300 font-semibold">Região</th>
                        <th className="px-4 py-3 text-left text-slate-300 font-semibold">Prazo</th>
                        <th className="px-4 py-3 text-right text-slate-300 font-semibold">Valor</th>
                      </tr>
                    </thead>
                    <tbody>
                      {PRICE_TABLE_ROWS.map((row, i) => (
                        <tr
                          key={i}
                          className={`border-t border-slate-700/60 ${i % 2 === 0 ? 'bg-slate-800' : 'bg-slate-800/40'}`}
                        >
                          <td className="px-4 py-3 text-white">{row.regiao}</td>
                          <td className="px-4 py-3 text-slate-300">{row.prazo}</td>
                          <td className="px-4 py-3 text-right">
                            <span className="px-2.5 py-1 rounded-full bg-sky-500/15 text-sky-300 font-medium text-xs">
                              {row.valor}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="mt-6 flex flex-col sm:flex-row gap-3">
                  <button
                    onClick={() => {
                      onClose();
                      document.querySelector('#contato')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="btn-primary flex-1 justify-center"
                  >
                    Solicitar Orçamento
                  </button>
                  <a
                    href="tabela.htm"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary flex-1 justify-center"
                  >
                    Ver Tabela Completa
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
