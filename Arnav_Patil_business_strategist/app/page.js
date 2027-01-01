import TopBar from '@/components/landing/TopBar';
import Stats from '@/components/landing/Stats';
import Faq from '@/components/landing/Faq';
import Hero from '@/components/landing/Hero';
import About from '@/components/landing/About';
import Audience from '@/components/landing/Audience';
import Testimonials from '@/components/landing/Testimonials';
import Journey from '@/components/landing/Journey';
import StickyCta from '@/components/landing/StickyCta';
import BookingModal from '@/components/landing/BookingModal';

import data from '@/data/landing.json';

export default function Home() {
  return (
    <>
      <TopBar />
      <main>
        <Hero />
        <Stats />
        <About />
        <Audience />
        <Testimonials />
        <Journey />
        <Faq />
      </main>
      <footer className="border-t border-ink/10 px-4 pb-24 pt-8 text-center text-sm text-muted">{data.footer.copyright}</footer>
      <StickyCta />
      <BookingModal />
    </>
  );
}
