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
    <div className="min-h-screen w-full overflow-x-hidden relative bg-[#FAF9F6] font-sans text-slate-800 selection:bg-brand-accent/30 selection:text-[#0B192C]">
      <Toaster position="top-center" richColors />
      <Header />
      <main>
        <Hero />
        <About />
        <Services />
        <Team />
        <ModernDentistry />
        <Testimonials />
        <FAQ />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
