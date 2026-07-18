import type React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import SocialProof from './components/SocialProof';
import Services from './components/Services';
import VideoInsights from './components/VideoInsights';
import WhyChoose from './components/WhyChoose';
import Process from './components/Process';
import FAQ from './components/FAQ';
import CTA from './components/CTA';
import Contact from './components/Contact';
import Footer from './components/Footer';
import WhatsAppFloat from './components/WhatsAppFloat';
import PrivacyPolicy from './components/PrivacyPolicy';
import TermsOfUse from './components/TermsOfUse';

function SiteLayout({ children, offsetTop = true }: { children: React.ReactNode; offsetTop?: boolean }) {
  return (
    <>
      <Navbar />
      <main className={offsetTop ? 'pt-20' : ''}>{children}</main>
      <Footer />
    </>
  );
}

function HomePage() {
  return (
    <SiteLayout offsetTop={false}>
      <Hero />
      <VideoInsights />
      <FAQ />
      <CTA />
      <SocialProof />
    </SiteLayout>
  );
}

function ServicesPage() {
  return (
    <SiteLayout>
      <Services />
      <Process />
      <FAQ />
      <CTA />
    </SiteLayout>
  );
}

function AboutPage() {
  return (
    <SiteLayout>
      <WhyChoose />
      <SocialProof />
      <CTA />
    </SiteLayout>
  );
}

function ProcessPage() {
  return (
    <SiteLayout>
      <Process />
      <CTA />
    </SiteLayout>
  );
}

function VideosPage() {
  return (
    <SiteLayout>
      <VideoInsights />
      <CTA />
    </SiteLayout>
  );
}

function ContactPage() {
  return (
    <SiteLayout>
      <Contact />
    </SiteLayout>
  );
}

export default function App() {
  return (
    <Router>
      <div className="min-h-screen">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/servicos" element={<ServicesPage />} />
          <Route path="/sobre" element={<AboutPage />} />
          <Route path="/processo" element={<ProcessPage />} />
          <Route path="/videos" element={<VideosPage />} />
          <Route path="/contacto" element={<ContactPage />} />
          <Route path="/privacidade" element={<PrivacyPolicy />} />
          <Route path="/termos" element={<TermsOfUse />} />
        </Routes>
        <WhatsAppFloat />
      </div>
    </Router>
  );
}
