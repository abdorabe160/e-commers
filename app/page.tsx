import { MotionProvider } from "@/components/motion-provider";
import { Navigation } from "@/components/navigation";
import { AboutSection } from "@/app/sections/about";
import { ContactSection } from "@/app/sections/contact";
import { ExpertiseSection } from "@/app/sections/expertise";
import { SiteFooter } from "@/app/sections/footer";
import { HeroSection } from "@/app/sections/hero";
import { ProjectsSection } from "@/app/sections/projects";
import { SkillsSection } from "@/app/sections/skills";
import { StackStrip } from "@/app/sections/stack-strip";
import { StructuredData } from "@/app/structured-data";

export default function Home() {
  return (
    <MotionProvider>
      <StructuredData />
      <Navigation />
      <main>
        <HeroSection />
        <StackStrip />
        <AboutSection />
        <ExpertiseSection />
        <ProjectsSection />
        <SkillsSection />
        <ContactSection />
      </main>
      <SiteFooter />
    </MotionProvider>
  );
}
