import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import TheShift from "@/components/TheShift";
import WhatYouLearn from "@/components/WhatYouLearn";
import InsideTheBook from "@/components/InsideTheBook";
import AboutAuthor from "@/components/AboutAuthor";
import Testimonials from "@/components/Testimonials";
import WaitlistCTA from "@/components/WaitlistCTA";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <TheShift />
        <WhatYouLearn />
        <InsideTheBook />
        <AboutAuthor />
        <Testimonials />
        <WaitlistCTA />
        <FAQ />
      </main>
      <Footer />
    </>
  );
}
