import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import SessionDetails from '@/components/SessionDetails';
import ComparisonSection from '@/components/ComparisonSection';
import BlueprintSteps from '@/components/BlueprintSteps';
import InsideMasterclass from '@/components/InsideMasterclass';
import VideoTestimonialsSection from '@/components/VideoTestimonialsSection';
import TestimonialsSection from '@/components/TestimonialsSection';
import TextTestimonialsSection from '@/components/TextTestimonialsSection';
import EligibilitySection from '@/components/EligibilitySection';
import ValueProposition from '@/components/ValueProposition';
import HowItWorksSection from '@/components/HowItWorksSection';
import GuideBio from '@/components/GuideBio';
import UdyamiAwardsSection from '@/components/UdyamiAwardsSection';
import MissionSection from '@/components/MissionSection';
import FAQSection from '@/components/FAQSection';
import CTASection from '@/components/CTASection';
import Footer from '@/components/Footer';
import RegisterModal from '@/components/RegisterModal';
import BonusCountdown from '@/components/BonusCountdown';
import BusinessBreakthrough from '@/components/BusinessBreakthrough';
import TrustStats from '@/components/TrustStats';

export default function Home() {
  return (
    <div className="mesh-gradient grain-overlay min-h-screen text-white overflow-x-hidden relative">
      {/* <Navbar /> */}
      <HeroSection />
      <SessionDetails />
      <BonusCountdown />
      
      <BusinessBreakthrough />
      <TrustStats />
      <TestimonialsSection />
      
      {/* <ComparisonSection /> */}
      <BlueprintSteps />
      
      <VideoTestimonialsSection />
      <TextTestimonialsSection />
      
      <EligibilitySection />
      {/* <ValueProposition /> */}
      <InsideMasterclass />
      <HowItWorksSection />
      <GuideBio />
      <UdyamiAwardsSection />
      <MissionSection />
      <CTASection />
      <FAQSection />
      
      <Footer />
      <RegisterModal />
    </div>
  );
}
