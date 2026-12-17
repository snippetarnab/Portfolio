import { portfolioData as d } from "@/data/portfolioData";
import Section from "./Section";

export default function Certificates() {
  return (
    <Section id="certificates" title={d.certificates.title}>
      <ul className="flex flex-wrap gap-x-5 gap-y-3 text-sm">
        {d.certificates.items.map((certificate) => (
          <li key={certificate.name}>
            <a
              href={certificate.href}
              target="_blank"
              rel="noreferrer"
              className="underline underline-offset-4 decoration-line transition-colors hover:text-fg hover:decoration-fg"
            >
              <span>{certificate.name}</span>
              <span className="text-muted"> · {certificate.issuer}</span>
            </a>
          </li>
        ))}
      </ul>
    </Section>
  );
}
