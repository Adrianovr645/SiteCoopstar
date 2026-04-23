import { HelmetProvider, Helmet } from 'react-helmet-async';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Hero from './components/sections/Hero';
import About from './components/sections/About';
import Services from './components/sections/Services';
import HowItWorks from './components/sections/HowItWorks';
import FAQ from './components/sections/FAQ';
import Contact from './components/sections/Contact';
import { COMPANY } from './data/content';

export default function App() {
  return (
    <HelmetProvider>
      <Helmet>
        <title>{COMPANY.name} — Moto Frete em São Paulo 24h</title>
        <meta
          name="description"
          content="Coopstar Express: especialistas em moto frete, delivery e coletas em São Paulo e Grande SP há mais de 9 anos. Atendimento 24 horas, segunda a segunda."
        />
        <meta name="keywords" content="moto frete, delivery, entregas, São Paulo, Grande SP, coleta, documentos, motoboy" />
        <meta property="og:title" content="Coopstar Express — Moto Frete em São Paulo 24h" />
        <meta property="og:description" content="Especialistas em moto frete e delivery em SP há mais de 9 anos. 24h, segunda a segunda." />
        <meta property="og:type" content="website" />
        <link rel="canonical" href="https://coopstarexpress.com.br" />
      </Helmet>

      <div className="min-h-screen bg-slate-900">
        <Navbar />
        <main id="main-content">
          <Hero />
          <About />
          <Services />
          <HowItWorks />
          <FAQ />
          <Contact />
        </main>
        <Footer />
      </div>
    </HelmetProvider>
  );
}
