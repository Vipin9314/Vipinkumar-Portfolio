import Link from "next/link";

import { FOOTER_DATA, PROFILE } from "@/constants";

export const Footer = () => {
  return (
    <footer className="w-full bg-[#050912]/90 text-slate-200 p-[15px] border-t border-slate-800/80 mt-10">
      <div className="w-full max-w-6xl flex flex-col items-center justify-center m-auto py-10">
        <div className="w-full h-full flex flex-row items-start justify-around flex-wrap gap-8">
          {FOOTER_DATA.map((column) => (
            <div
              key={column.title}
              className="min-w-[200px] h-auto flex flex-col items-center justify-start"
            >
              <h3 className="font-bold text-[15px] uppercase tracking-wider text-amber-300 mb-3">
                {column.title}
              </h3>
              {column.data.map(({ icon: Icon, name, link }) => {
                const isExternal = link.startsWith("http");
                const isDownload = link.endsWith(".pdf");
                return (
                  <Link
                    key={`${column.title}-${name}`}
                    href={link}
                    target={isExternal ? "_blank" : undefined}
                    rel={isExternal ? "noreferrer noopener" : undefined}
                    download={isDownload ? "Vipin_Kumar_Resume.pdf" : undefined}
                    className="flex flex-row items-center my-[7px] text-slate-300 hover:text-sky-300 transition-colors text-sm"
                  >
                    {Icon && <Icon className="flex-shrink-0 text-sky-400" />}
                    <span className="ml-[8px]">{name}</span>
                  </Link>
                );
              })}
            </div>
          ))}
        </div>

        <div className="mt-10 pt-6 border-t border-slate-800/70 w-full text-[13px] text-slate-400 text-center">
          &copy; {PROFILE.name} {new Date().getFullYear()}. Bench Sales Recruiter
          &bull; US IT Staffing. All rights reserved.
        </div>
      </div>
    </footer>
  );
};
