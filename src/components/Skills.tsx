import { portfolioData as d } from "@/data/portfolioData";
import type { IconType } from "react-icons";
import { FaAws, FaRobot } from "react-icons/fa";
import { VscCode } from "react-icons/vsc";
import {
  SiDocker,
  SiExpress,
  SiFastapi,
  SiGit,
  SiGithub,
  SiHuggingface,
  SiJavascript,
  SiMongodb,
  SiMysql,
  SiNextdotjs,
  SiNodedotjs,
  SiPandas,
  SiPostgresql,
  SiPostman,
  SiPython,
  SiPytorch,
  SiReact,
  SiRedis,
  SiSupabase,
  SiTypescript,
} from "react-icons/si";
import { LuSparkles } from "react-icons/lu";
import Section from "./Section";
import BrandIcon from "./BrandIcon";

const skillIcons: Record<string, { icon: IconType; color: string }> = {
  Python: { icon: SiPython, color: "#3776AB" },
  JavaScript: { icon: SiJavascript, color: "#B89B00" },
  TypeScript: { icon: SiTypescript, color: "#3178C6" },
  React: { icon: SiReact, color: "#149ECA" },
  "Next.js": { icon: SiNextdotjs, color: "#111111" },
  "Node.js": { icon: SiNodedotjs, color: "#5FA04E" },
  Express: { icon: SiExpress, color: "#333333" },
  FastAPI: { icon: SiFastapi, color: "#05998B" },
  MongoDB: { icon: SiMongodb, color: "#47A248" },
  PostgreSQL: { icon: SiPostgresql, color: "#4169E1" },
  MySQL: { icon: SiMysql, color: "#4479A1" },
  Redis: { icon: SiRedis, color: "#DC382D" },
  Supabase: { icon: SiSupabase, color: "#3FCF8E" },
  Docker: { icon: SiDocker, color: "#2496ED" },
  AWS: { icon: FaAws, color: "#E99000" },
  Git: { icon: SiGit, color: "#F05032" },
  GitHub: { icon: SiGithub, color: "#181717" },
  Pytorch: { icon: SiPytorch, color: "#EE4C2C" },
  Pandas: { icon: SiPandas, color: "#150458" },
  Gemini: { icon: LuSparkles, color: "#8B5CF6" },
  Ollama: { icon: LuSparkles, color: "#10B981" },
  LangChain: { icon: LuSparkles, color: "#0EA5E9" },
  "Hugging Face": { icon: SiHuggingface, color: "#FFD21E" },
  OpenAI: { icon: FaRobot, color: "#10A37F" },
  "VS Code": { icon: VscCode, color: "#007ACC" },
  Postman: { icon: SiPostman, color: "#FF6C37" },
};

const fallbackSkillIcon = { icon: LuSparkles, color: "#A78BFA" };

export default function Skills() {
  return (
    <Section id="skills" title={d.skills.title}>
      <ul className="divide-y divide-line border-y border-line">
        {d.skills.categories.map((category) => (
          <li
            key={category.name}
            className="grid gap-3 py-4 sm:grid-cols-[152px_minmax(0,1fr)] sm:gap-10"
          >
            <h3 className="text-sm font-medium text-muted">{category.name}</h3>
            <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
              {category.items.map((skill) => {
                const skillIcon = skillIcons[skill] ?? fallbackSkillIcon;

                return (
                  <li key={skill}>
                    <span className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1.5 text-sm text-fg">
                      <BrandIcon
                        icon={skillIcon.icon}
                        color={skillIcon.color}
                        size={16}
                      />
                      {skill}
                    </span>
                  </li>
                );
              })}
            </ul>
          </li>
        ))}
      </ul>
    </Section>
  );
}
