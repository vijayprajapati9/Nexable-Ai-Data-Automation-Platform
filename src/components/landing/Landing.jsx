import Navbar from "./Navbar.jsx";
import Hero from "./Hero.jsx";
import Trusted from "./Trusted.jsx";
import Features from "./Features.jsx";
import Workflow from "./Workflow.jsx";
import Pricing from "./Pricing.jsx";
import Testimonials from "./Testimonials.jsx";
import FAQ from "./FAQ.jsx";
import Footer from "./Footer.jsx";
import GradientMesh from "./GradientMesh.jsx";

export default function Landing() {
  return (
    <div className="relative min-h-screen bg-bg text-text font-sans overflow-x-hidden">
      <GradientMesh />
      <Navbar />
      <main>
        <Hero />
        <Trusted />
        <Features />
        <Workflow />
        <Pricing />
        <Testimonials />
        <FAQ />
      </main>
      <Footer />
    </div>
  );
}
