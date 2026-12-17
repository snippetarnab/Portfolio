import { portfolioData as d } from "@/data/portfolioData";
import Section from "./Section";

export default function Education() {
  const education = d.education;

  return (
    <Section id="education" title={education.title}>
      <div className="space-y-6">
        {education.items.map((item) => (
          <div key={`${item.institution}-${item.qualification}`}>
            <h3 className="font-medium">{item.institution}</h3>
            <p className="mt-1 text-sm text-muted">
              {item.qualification} ({item.period})
            </p>
          </div>
        ))}
      </div>
    </Section>
  );
}
