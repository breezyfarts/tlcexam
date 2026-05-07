import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import WhoIsThisFor from '@/components/WhoIsThisFor';
import ExamCoverage from '@/components/ExamCoverage';
import Features from '@/components/Features';
import Pricing from '@/components/Pricing';
import EmailCapture from '@/components/EmailCapture';
import FAQ from '@/components/FAQ';
import Footer from '@/components/Footer';

// Single-page landing — all sections stacked vertically
export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <WhoIsThisFor />
        <ExamCoverage />
        <Features />
        <Pricing />
        <EmailCapture />
        <FAQ />
      </main>
      <Footer />
    </>
  );
}
