import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import LogoCloud from '@/components/LogoCloud';
import Destinations from '@/components/Destinations';
import HowItWorks from '@/components/HowItWorks';
import CTABanner from '@/components/CTABanner';
import FAQ from '@/components/FAQ';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      <Hero />
      <LogoCloud />
      <Destinations />
      <HowItWorks />
      <CTABanner />
      <FAQ />
      <Footer />
    </main>
  );
}
