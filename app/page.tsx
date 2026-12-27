import { Encryption } from "@/components/main/encryption";
import { Hero } from "@/components/main/hero";
import { MarqueeStrip } from "@/components/main/marquee-strip";
import { Projects } from "@/components/main/projects";
import { Skills } from "@/components/main/skills";
import Contact from "@/components/main/contact";
import { Experience } from "@/components/main/experience";
import { LandingZoom } from "@/components/sub/landing-zoom";

export default function Home() {
  return (
    <LandingZoom>
      <main className="h-full w-full overflow-x-clip">
        <div className="flex flex-col gap-12 sm:gap-16">
          <Hero />
          <MarqueeStrip />
          <Skills />
          <Encryption />
          <Experience />
          <Projects />
          <Contact />
        </div>
      </main>
    </LandingZoom>
  );
}
