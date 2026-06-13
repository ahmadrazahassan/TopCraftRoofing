import { Hero } from "@/components/sections/Hero";
import { StormDamage } from "@/components/sections/StormDamage";
import { Services } from "@/components/sections/Services";
import { WhyTrustUs } from "@/components/sections/WhyTrustUs";
import { Stats } from "@/components/sections/Stats";
import { BeforeAfter } from "@/components/sections/BeforeAfter";
import { Testimonials } from "@/components/sections/Testimonials";
import { FAQ } from "@/components/sections/FAQ";
import { Blog } from "@/components/sections/Blog";

export default function Home() {
  return (
    <main>
      <Hero />
      <StormDamage />
      <Services />
      <WhyTrustUs />
      <Stats />
      <BeforeAfter />
      <Testimonials />
      <FAQ />
      <Blog />
    </main>
  );
}
