import Stats from '@/components/landing/Stats';
// import Faq from '@/components/landing/Faq'; // FAQ is hidden for now
import Hero from '@/components/landing/Hero';
import About from '@/components/landing/About';
import Audience from '@/components/landing/Audience';
import Testimonials from '@/components/landing/Testimonials';
import Journey from '@/components/landing/Journey';
import StickyCta from '@/components/landing/StickyCta';
import BookingModal from '@/components/landing/BookingModal';

export default function Home() {
  return (
    <>
      <main>
        <Hero />
        <About />
        <Stats />
        <Audience />
        <Testimonials />
        <Journey />
        {/* <Faq /> */}
      </main>
      <StickyCta />
      <BookingModal />
    </>
  );
}
