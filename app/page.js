import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Intro from "@/components/Intro";

import Support from "@/components/Support";
import About from "@/components/About";
import Office from "@/components/Office";
import FAQs from "@/components/FAQs";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";
import Specialties from "@/components/Specialties";



export default function Home() {
  return (


    <main className="bg-[#f7f4ef] text-[#2f2a24]">

      <Navbar />
      <Hero />
      <Intro />
      <About />
      <Specialties/>
        <Support />
      <Office />
      <FAQs />
      <CTA />
      <Footer />

    </main>
  );
}


