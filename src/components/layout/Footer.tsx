import { Phone, Mail, MapPin, Zap } from 'lucide-react';
import { COMPANY, NAV_LINKS } from '../../data/content';

export default function Footer() {
  const handleNav = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-950 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">

          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-brand-500 to-sky-500 flex items-center justify-center">
                <Zap className="w-5 h-5 text-white" />
              </div>
              <span className="font-bold text-lg text-white">
                Coopstar <span className="text-sky-400">Express</span>
              </span>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed">
              Especialistas em moto frete há mais de 9 anos. Agilidade e confiança para o seu negócio.
            </p>
          </div>

          {/* Quick nav */}
          <div>
            <h3 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Navegação</h3>
            <ul className="space-y-2">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <button
                    onClick={() => handleNav(link.href)}
                    className="text-slate-400 hover:text-sky-400 text-sm transition-colors duration-150"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Contato</h3>
            <ul className="space-y-3">
              <li>
                <a
                  href={`tel:${COMPANY.phone1.replace(/\D/g, '')}`}
                  className="flex items-center gap-2 text-slate-400 hover:text-sky-400 text-sm transition-colors"
                  aria-label={`Ligar para ${COMPANY.phone1}`}
                >
                  <Phone className="w-4 h-4 text-sky-500 flex-shrink-0" />
                  {COMPANY.phone1} / {COMPANY.phone2}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${COMPANY.email}`}
                  className="flex items-center gap-2 text-slate-400 hover:text-sky-400 text-sm transition-colors"
                >
                  <Mail className="w-4 h-4 text-sky-500 flex-shrink-0" />
                  {COMPANY.email}
                </a>
              </li>
              <li>
                <a
                  href={COMPANY.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-2 text-slate-400 hover:text-sky-400 text-sm transition-colors"
                  aria-label="Ver endereço no mapa"
                >
                  <MapPin className="w-4 h-4 text-sky-500 flex-shrink-0 mt-0.5" />
                  {COMPANY.address}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-slate-800 text-center">
          <p className="text-slate-500 text-xs">{COMPANY.copyright}</p>
        </div>
      </div>
    </footer>
  );
}
