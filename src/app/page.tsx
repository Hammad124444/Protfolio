import { HeroSection } from "@/components/sections/hero-section";
import { AboutSection } from "@/components/sections/about-section";
import { ExperienceSection } from "@/components/sections/experience-section";
// import { BrandsSection } from "@/components/sections/brands-section";
import { TestimonialsSection } from "@/components/sections/testimonials-section";
// import { ContentSection } from "@/components/sections/content-section";
import { ProjectsSection } from "@/components/sections/projects-section";
import { WritingSection } from "@/components/sections/writing-section";
import { OpenToWorkSection } from "@/components/sections/open-to-work-section";
import { ContactSection } from "@/components/sections/contact-section";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <ExperienceSection />
      {/* <BrandsSection /> */}
      <TestimonialsSection />
      {/* <ContentSection /> */}
      <ProjectsSection />
      <WritingSection />
      <OpenToWorkSection />
      <ContactSection />
    </>
  );
}
