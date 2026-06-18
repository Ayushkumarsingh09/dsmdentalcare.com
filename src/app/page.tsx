import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { HeroSection } from "@/components/sections/hero";
import { TrustBar } from "@/components/sections/trust-bar";
import { WhyChooseUs } from "@/components/sections/why-choose-us";
import { ServicesSection } from "@/components/sections/services";
import { PatientJourney } from "@/components/sections/patient-journey";
import { DoctorSection } from "@/components/sections/doctor";
import { BeforeAfterGallery } from "@/components/sections/before-after";
import { TestimonialsSection } from "@/components/sections/testimonials";
import { TechnologySection } from "@/components/sections/technology";
import { InsuranceSection } from "@/components/sections/insurance";
import { LocationSection } from "@/components/sections/location";
import { ContactCTA } from "@/components/sections/contact-cta";
import { FAQSection } from "@/components/sections/faq";
import { EmergencyBanner } from "@/components/features/emergency-banner";
import { AIChatbot, FloatingActions } from "@/components/features/floating-actions";
import { StickyBookingCTA } from "@/components/features/sticky-booking";

export default function Home() {
  return (
    <>
      <EmergencyBanner />
      <Header />
      <main>
        <HeroSection />
        <TrustBar />
        <WhyChooseUs />
        <ServicesSection />
        <PatientJourney />
        <DoctorSection />
        <BeforeAfterGallery />
        <TestimonialsSection />
        <TechnologySection />
        <InsuranceSection />
        <LocationSection />
        <FAQSection />
        <ContactCTA />
      </main>
      <Footer />
      <AIChatbot />
      <FloatingActions />
      <StickyBookingCTA />
    </>
  );
}
