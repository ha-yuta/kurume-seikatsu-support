import Header from "@/components/Header";
import Hero from "@/components/Hero";
import AudienceServices from "@/components/AudienceServices";
import WorkPhotos from "@/components/WorkPhotos";
import TrustBadges from "@/components/TrustBadges";
import Problems from "@/components/Problems";
import Services from "@/components/Services";
import PestControlReferral from "@/components/PestControlReferral";
import OperatorProfile from "@/components/OperatorProfile";
import Testimonials from "@/components/Testimonials";
import Pricing from "@/components/Pricing";
import Process from "@/components/Process";
import AreaHours from "@/components/AreaHours";
import NotAccepted from "@/components/NotAccepted";
import FAQ from "@/components/FAQ";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Header />
      <Hero />
      <AudienceServices />
      <OperatorProfile />
      <WorkPhotos />
      <TrustBadges />
      <Problems />
      <Services />
      <PestControlReferral />
      <Testimonials />
      <Pricing />
      <Process />
      <AreaHours />
      <NotAccepted />
      <FAQ />
      <CTA />
      <Footer />
    </main>
  );
}
