import Hero from "@/components/Hero";
import Education from "@/components/Education";
import Certificates from "@/components/Certificates";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Page() {
  return (
    <div className="min-h-screen md:pl-64">
      <aside className="fixed inset-y-0 left-0 z-20 hidden w-64 flex-col border-r border-line bg-bg px-7 py-8 md:flex">
        <a href="#home" className="font-semibold tracking-tight text-fg">
          Arnab Parua
        </a>
        <nav aria-label="Main navigation" className="mt-14">
          <ul className="divide-y divide-line border-y border-line text-sm text-muted">
            {[
              ["Home", "#home"],
              ["Education", "#education"],
              ["Certificates", "#certificates"],
              ["Projects", "#projects"],
              ["Skills", "#skills"],
            ].map(([label, href]) => (
              <li key={href}>
                <a
                  href={href}
                  className="block py-3 transition-colors hover:text-fg"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="mt-auto border-t border-line pt-6">
          <Contact layout="rail" />
        </div>
      </aside>
      <header className="sticky top-0 z-10 border-b border-line/80 bg-bg/95 backdrop-blur md:hidden">
        <nav
          aria-label="Main navigation"
          className="mx-auto flex h-16 max-w-[760px] items-center justify-between px-5"
        >
          <a href="#home" className="font-medium tracking-tight text-fg">
            Arnab Parua
          </a>
          <div className="flex items-center gap-5 text-sm text-muted">
            <a className="transition-colors hover:text-fg" href="#projects">
              Projects
            </a>
            <a className="transition-colors hover:text-fg" href="#skills">
              Skills
            </a>
          </div>
        </nav>
      </header>
      <main className="mx-auto max-w-[760px] px-5 pb-20 pt-14 sm:pt-20">
        <Hero />
        <Education />
        <Certificates />
        <Projects />
        <Skills />
      </main>
      <Footer />
    </div>
  );
}
