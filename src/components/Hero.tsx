import { portfolioData as d } from "@/data/portfolioData";
import Contact from "./Contact";

export default function Hero() {
  const p = d.person;

  return (
    <section id="home" className="scroll-mt-24 pb-16 sm:pb-20">
      <div className="grid gap-8 sm:grid-cols-[152px_minmax(0,1fr)] sm:gap-10">
        <div className="flex items-center">
          <img
            src={p.avatar}
            alt={p.name}
            className="h-20 w-20 shrink-0 rounded-md border border-line object-cover transition-all duration-300 sm:h-24 sm:w-24 lg:h-28 lg:w-28"
          />
        </div>
        <div className="space-y-7 sm:pt-1">
          <div>
            <h1 className="text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
              I am {p.name}
            </h1>
          </div>
          <p className="max-w-2xl leading-7 text-fg/90">{p.about}</p>
        </div>
      </div>
      <div className="mt-7 md:hidden">
        <Contact layout="inline" />
      </div>
    </section>
  );
}
