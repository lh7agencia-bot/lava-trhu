/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {Navbar} from './components/Navbar';
import {Hero} from './components/Hero';
import {ServicesSection} from './components/ServicesSection';
import {GallerySection} from './components/GallerySection';
import {TestimonialsSection} from './components/TestimonialsSection';
import {FaqSection} from './components/FaqSection';
import {ContactSection} from './components/ContactSection';
import {Footer} from './components/Footer';
import {FloatingWhatsApp} from './components/FloatingWhatsApp';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F6F6F6] text-[#222222]">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <ServicesSection />
        <GallerySection />
        <TestimonialsSection />
        <FaqSection />
        <ContactSection />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
