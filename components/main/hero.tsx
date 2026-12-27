import { HeroContent } from "@/components/sub/hero-content";

export const Hero = () => {
  return (
    <section
      id="about-me"
      className="relative flex flex-col min-h-[92vh] w-full justify-center pb-12 overflow-hidden"
    >
      {/* Subtle blended space blackhole backdrop (matches original space aesthetic) */}
      <video
        autoPlay
        muted
        loop
        playsInline
        className="rotate-180 absolute top-[-280px] sm:top-[-320px] left-0 w-full h-full object-cover opacity-40 mix-blend-screen -z-10 pointer-events-none"
      >
        <source src="/videos/blackhole.webm" type="video/webm" />
      </video>

      {/* Soft top cosmic lighting flare */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[900px] max-w-full h-[360px] bg-[radial-gradient(ellipse_at_top,rgba(56,189,248,0.16),rgba(245,158,11,0.06)_45%,transparent_75%)] -z-10"
      />
      <HeroContent />
    </section>
  );
};
