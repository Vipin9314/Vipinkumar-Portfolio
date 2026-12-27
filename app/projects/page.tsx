import { FOCUS_AREAS_BY_CATEGORY } from "@/constants";
import Link from "next/link";
import { RxChevronLeft } from "react-icons/rx";
import { LandingZoom } from "@/components/sub/landing-zoom";

export default function ProjectsPage() {
  return (
    <LandingZoom>
      <div className="relative flex flex-col items-center justify-center py-24 h-full w-full min-h-screen">
        <Link
          href="/"
          aria-label="Back to home"
          className="absolute top-24 left-6 sm:left-10 z-[30] flex items-center justify-center p-2.5 rounded-full bg-slate-900 border border-slate-700 text-white hover:border-amber-400 hover:text-amber-300 transition-colors duration-300"
        >
          <RxChevronLeft size={28} />
        </Link>
        <h1 className="text-3xl sm:text-4xl md:text-[42px] font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-sky-400 via-blue-400 to-amber-300 py-14 text-center px-4 tracking-tight">
          Core Focus Areas
        </h1>

        <div className="flex flex-col gap-16 w-full px-6 sm:px-16 max-w-[1400px] z-[20]">
          {FOCUS_AREAS_BY_CATEGORY.map((category) => (
            <div key={category.category} className="flex flex-col gap-8">
              <h2 className="text-2xl sm:text-3xl font-bold text-white border-b-2 border-amber-400 pb-3 w-fit">
                {category.category}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {category.data.map((item) => (
                  <div
                    key={item.title}
                    className="exec-card p-6 sm:p-7 rounded-2xl border border-slate-700/80 hover:border-sky-400/75 transition-all duration-300 flex flex-col justify-between shadow-lg shadow-black/25"
                  >
                    <div>
                      <h3 className="text-xl font-bold text-white mb-3">
                        {item.title}
                      </h3>
                      <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-2 mt-5">
                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-3 py-1 text-xs font-semibold text-sky-200 bg-sky-500/10 rounded-full border border-sky-400/35"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </LandingZoom>
  );
}
