import { portfolioData as d } from "@/data/portfolioData";

export default function Footer() {
  return (
    <footer className="mx-auto max-w-[1100px] px-4 pb-8 pt-4 text-center text-[11px] text-muted">
      © {new Date().getFullYear()} {d.person.name}
    </footer>
  );
}
