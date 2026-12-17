import { portfolioData as d } from "@/data/portfolioData";
import { FaLinkedinIn } from "react-icons/fa";
import { SiGithub, SiX } from "react-icons/si";
import BrandIcon from "./BrandIcon";

const socialIcons: Record<string, { icon: IconType; color: string }> = {
  GitHub: { icon: SiGithub, color: "var(--github-social)" },
  LinkedIn: { icon: FaLinkedinIn, color: "var(--linkedin-social)" },
  X: { icon: SiX, color: "var(--x-social)" },
};

import type { IconType } from "react-icons";

export default function Contact({
  layout = "rail",
}: {
  layout?: "rail" | "inline";
}) {
  const isRail = layout === "rail";

  return (
    <nav aria-label="Social links" className="min-w-0">
      {isRail && <p className="mb-3 text-xs font-medium text-muted">Social</p>}
      <ul
        className={
          isRail
            ? "flex flex-col gap-3 text-sm text-muted"
            : "flex flex-wrap gap-x-5 gap-y-3 text-sm text-muted"
        }
      >
        {d.socials.map((social) => (
          <li key={social.label}>
            <a
              href={social.href}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 transition-colors hover:text-fg"
            >
              <BrandIcon
                icon={socialIcons[social.label].icon}
                color={socialIcons[social.label].color}
              />
              {social.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
