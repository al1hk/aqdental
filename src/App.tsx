/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import Team from "./components/Team";
import ModernDentistry from "./components/ModernDentistry";
import Testimonials from "./components/Testimonials";
import FAQ from "./components/FAQ";
import CTA from "./components/CTA";
import Footer from "./components/Footer";
import { Toaster } from "sonner";

export default function App() {
  return (
    <div className="min-h-screen bg-brand-bg font-sans text-slate-800 selection:bg-brand-blue/20">
      <Toaster position="top-center" richColors />
      <Header />
      <main>
        <div id="home"><Hero /></div>
        <div id="about"><About /></div>
        <div id="services"><Services /></div>
        <div id="doctors"><Team /></div>
        <ModernDentistry />
        <Testimonials />
        <div id="faq"><FAQ /></div>
        <div id="book"><CTA /></div>
      </main>
      <Footer />
    </div>
  );
}
