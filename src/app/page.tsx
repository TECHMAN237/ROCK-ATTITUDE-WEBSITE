import { Hero } from "@/components/home/Hero";
import { ServicesMarquee } from "@/components/home/ServicesMarquee";
import { Manifesto } from "@/components/home/Manifesto";
import { Expertises } from "@/components/home/Expertises";
import { TrueOrFalse } from "@/components/home/TrueOrFalse";
import { ReelsShowcase } from "@/components/home/ReelsShowcase";
import { Steps } from "@/components/home/Steps";
import { Offices } from "@/components/home/Offices";

export default function HomePage() {
  return (
    <>
      <Hero />
      <ServicesMarquee />
      <Manifesto />
      <Expertises />
      <TrueOrFalse />
      <ReelsShowcase />
      <Steps />
      <Offices />
    </>
  );
}
