import { useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Send, CheckCircle, AlertCircle } from 'lucide-react';
import emailjs from '@emailjs/browser';
import AnimatedSection from '../ui/AnimatedSection';
import { COMPANY } from '../../data/content';

interface FormData {
  name: string;
  email: string;
  phone: string;
  message: string;
}

// ⚠️  Substitua pelos seus IDs do EmailJS (https://www.emailjs.com)
const EMAILJS_SERVICE_ID  = 'service_coopstar';
const EMAILJS_TEMPLATE_ID = 'template_coopstar';
const EMAILJS_PUBLIC_KEY  = 'YOUR_PUBLIC_KEY';

export default function Contact() {
  const formRef = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormData>();

  const onSubmit = async (_data: FormData) => {
    setStatus('sending');
    try {
      await emailjs.sendForm(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        formRef.current!,
        EMAILJS_PUBLIC_KEY
      );
      setStatus('success');
      reset();
      setTimeout(() => setStatus('idle'), 6000);
    } catch {
      setStatus('error');
      setTimeout(() => setStatus('idle'), 5000);
    }
  };

  const inputClass = (hasError: boolean) =>
    `w-full bg-slate-800 border ${
      hasError ? 'border-red-500/60 focus:border-red-500' : 'border-slate-700 focus:border-sky-500'
    } rounded-xl px-4 py-3 text-white placeholder-slate-500 text-sm outline-none transition-all duration-200 focus:ring-2 ${
      hasError ? 'focus:ring-red-500/20' : 'focus:ring-sky-500/20'
    }`;

  return (
    <section
      id="contato"
      className="section-padding bg-gradient-to-b from-slate-950 to-slate-900"
      aria-labelledby="contact-title"
    >
      <div className="container-max">
        {/* Header */}
        <AnimatedSection className="text-center mb-16">
          <span className="inline-block px-3 py-1 rounded-full bg-accent-500/15 border border-accent-500/30 text-accent-400 text-xs font-semibold uppercase tracking-widest mb-4">
            Fale Conosco
          </span>
          <h2 id="contact-title" className="section-title">
            Pronto para agilizar{' '}
            <span className="gradient-text">suas entregas?</span>
          </h2>
          <p className="section-subtitle mx-auto">
            Entre em contato agora e receba atendimento imediato da nossa equipe.
          </p>
        </AnimatedSection>

        <div className="grid lg:grid-cols-5 gap-10">
          {/* Info cards */}
          <AnimatedSection direction="left" className="lg:col-span-2 flex flex-col gap-4">
            {/* Phone */}
            <a
              href={`tel:${COMPANY.phone1.replace(/\D/g, '')}`}
              className="card-glass p-5 flex items-center gap-4 hover:border-sky-500/50 hover:shadow-lg hover:shadow-sky-500/10 transition-all duration-300 group"
              aria-label={`Ligar para ${COMPANY.phone1}`}
            >
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-sky-600 to-brand-600 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                <Phone className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="text-slate-400 text-xs font-medium uppercase tracking-wider mb-0.5">Telefone</p>
                <p className="text-white font-semibold">{COMPANY.phone1}</p>
                <p className="text-slate-400 text-sm">{COMPANY.phone2}</p>
              </div>
            </a>

            {/* Email */}
            <a
              href={`mailto:${COMPANY.email}`}
              className="card-glass p-5 flex items-center gap-4 hover:border-sky-500/50 hover:shadow-lg hover:shadow-sky-500/10 transition-all duration-300 group"
            >
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-brand-600 to-sky-600 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                <Mail className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="text-slate-400 text-xs font-medium uppercase tracking-wider mb-0.5">E-mail</p>
                <p className="text-white font-semibold text-sm break-all">{COMPANY.email}</p>
              </div>
            </a>

            {/* Address */}
            <a
              href={COMPANY.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="card-glass p-5 flex items-center gap-4 hover:border-sky-500/50 hover:shadow-lg hover:shadow-sky-500/10 transition-all duration-300 group"
              aria-label="Ver localização no Google Maps"
            >
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-sky-600 to-brand-700 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                <MapPin className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="text-slate-400 text-xs font-medium uppercase tracking-wider mb-0.5">Endereço</p>
                <p className="text-white font-semibold text-sm">{COMPANY.address}</p>
                <p className="text-sky-400 text-xs mt-0.5 underline">Ver no mapa →</p>
              </div>
            </a>

            {/* Hours badge */}
            <div className="card-glass p-5 border-green-500/30 bg-green-500/5">
              <div className="flex items-center gap-2 mb-1">
                <span className="w-2.5 h-2.5 rounded-full bg-green-400 animate-pulse" />
                <p className="text-green-400 text-sm font-semibold">Atendimento 24 horas</p>
              </div>
              <p className="text-slate-400 text-xs">Segunda a Segunda-feira, com agendamento.</p>
            </div>
          </AnimatedSection>

          {/* Form */}
          <AnimatedSection direction="right" className="lg:col-span-3">
            <div className="card-glass p-7 sm:p-8">
              <h3 className="text-white font-bold text-lg mb-6">Envie uma mensagem</h3>

              <form ref={formRef} onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  {/* Name */}
                  <div>
                    <label htmlFor="name" className="block text-slate-300 text-xs font-semibold uppercase tracking-wider mb-1.5">
                      Nome <span className="text-red-400">*</span>
                    </label>
                    <input
                      id="name"
                      type="text"
                      placeholder="Seu nome completo"
                      autoComplete="name"
                      {...register('name', { required: 'Nome é obrigatório' })}
                      className={inputClass(!!errors.name)}
                    />
                    {errors.name && (
                      <p className="text-red-400 text-xs mt-1">{errors.name.message}</p>
                    )}
                  </div>

                  {/* Phone */}
                  <div>
                    <label htmlFor="phone" className="block text-slate-300 text-xs font-semibold uppercase tracking-wider mb-1.5">
                      Telefone
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      placeholder="(11) 99999-9999"
                      autoComplete="tel"
                      {...register('phone')}
                      className={inputClass(false)}
                    />
                  </div>
                </div>

                {/* Email */}
                <div>
                  <label htmlFor="email" className="block text-slate-300 text-xs font-semibold uppercase tracking-wider mb-1.5">
                    E-mail <span className="text-red-400">*</span>
                  </label>
                  <input
                    id="email"
                    type="email"
                    placeholder="seu@email.com"
                    autoComplete="email"
                    {...register('email', {
                      required: 'E-mail é obrigatório',
                      pattern: { value: /^\S+@\S+\.\S+$/, message: 'E-mail inválido' },
                    })}
                    className={inputClass(!!errors.email)}
                  />
                  {errors.email && (
                    <p className="text-red-400 text-xs mt-1">{errors.email.message}</p>
                  )}
                </div>

                {/* Message */}
                <div>
                  <label htmlFor="message" className="block text-slate-300 text-xs font-semibold uppercase tracking-wider mb-1.5">
                    Mensagem <span className="text-red-400">*</span>
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    placeholder="Descreva o serviço que precisa (origem, destino, tipo de item...)"
                    {...register('message', { required: 'Mensagem é obrigatória' })}
                    className={`${inputClass(!!errors.message)} resize-none`}
                  />
                  {errors.message && (
                    <p className="text-red-400 text-xs mt-1">{errors.message.message}</p>
                  )}
                </div>

                {/* Submit */}
                <motion.button
                  type="submit"
                  disabled={status === 'sending'}
                  whileTap={{ scale: 0.97 }}
                  className="btn-primary w-full justify-center py-3.5 text-base disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {status === 'sending' ? (
                    <>
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ repeat: Infinity, duration: 0.8, ease: 'linear' }}
                        className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full"
                      />
                      Enviando...
                    </>
                  ) : (
                    <>
                      <Send className="w-5 h-5" />
                      Enviar Mensagem
                    </>
                  )}
                </motion.button>

                {/* Feedback */}
                {status === 'success' && (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-center gap-2 p-3 rounded-xl bg-green-500/15 border border-green-500/30 text-green-400 text-sm"
                    role="alert"
                  >
                    <CheckCircle className="w-4 h-4 flex-shrink-0" />
                    Mensagem enviada! Entraremos em contato em breve.
                  </motion.div>
                )}
                {status === 'error' && (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-center gap-2 p-3 rounded-xl bg-red-500/15 border border-red-500/30 text-red-400 text-sm"
                    role="alert"
                  >
                    <AlertCircle className="w-4 h-4 flex-shrink-0" />
                    Erro ao enviar. Ligue diretamente para {COMPANY.phone1}.
                  </motion.div>
                )}
              </form>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
