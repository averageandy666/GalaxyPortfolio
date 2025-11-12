import { use, useState } from "react";
import { cn } from "@/lib/utils";

const skills = [
  // Frontend Development Skills
  { name: "HTML/CSS", level: 95, category: "Frontend" },
  { name: "JavaScript", level: 85, category: "Frontend" },
  { name: "React", level: 75, category: "Frontend" },
  { name: "Tailwind CSS", level: 75, category: "Frontend" },

  // Backend Development Skills
  { name: "Java", level: 90, category: "Backend" },
  { name: "Node.js", level: 75, category: "Backend" },
  { name: "RESTful APIs", level: 80, category: "Backend" },
  { name: "C", level: 70, category: "Backend" },
  { name: "Python", level: 60, category: "Backend" },
  { name: "Spring Boot", level: 60, category: "Backend" },
  { name: "VHDL", level: 50, category: "Backend" },
  { name: "Assembly", level: 40, category: "Backend" },

  // Database Skills
  { name: "MongoDB", level: 70, category: "Database" },
  { name: "MySQL", level: 65, category: "Database" },

  // Tools & Development Environment Skills
  { name: "VS Code", level: 95, category: "Tools" },
  { name: "Git", level: 80, category: "Tools" },
  { name: "Postman", level: 70, category: "Tools" },
  { name: "Linux / Bash", level: 60, category: "Tools" },
  { name: "JUnit / Spring Boot Testing", level: 50, category: "Tools" },
  { name: "Figma", level: 50, category: "Tools" },

  // Networking Skills
  { name: "TCP/IP", level: 70, category: "Networking" },
  { name: "HTTP/HTTPS", level: 70, category: "Networking" },

  // Cybersecurity Skills
  { name: "Authentication & Security", level: 65, category: "Cybersecurity" },
  { name: "Cryptography", level: 60, category: "Cybersecurity" },
];

const categories = [
  "all",
  "Frontend",
  "Backend",
  "Database",
  "Tools",
  "Networking",
  "Cybersecurity",
];

export const SkillsSection = () => {
  const [activeCategory, setActiveCategory] = useState("all");
  const filteredSkills = skills.filter((skill) =>
    activeCategory === "all" ? true : skill.category === activeCategory
  );

  return (
    <section id="skills" className="py-24 px-4 bg-secondary/30">
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
          My <span className="text-primary"> Skills</span>
        </h2>

        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category, key) => (
            <button
              key={key}
              onClick={() => setActiveCategory(category)}
              className={cn(
                "px-5 py-2 rounded-full transition-color duration-300 capitalize",
                activeCategory === category
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary/70 text-foreground hover:bg-secondary"
              )}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredSkills.map((skill, index) => (
            <div
              key={index}
              className="bg-card p-6 rounded-lg shadow-xs card-hover"
            >
              <div className="text-left mb-4">
                <h3 className="font-semibold text-lg"> {skill.name}</h3>
              </div>
              <div className="w-full bg-secondary/50 h-2 rounded-full overflow-hidden">
                <div
                  className="bg-primary h-2 rounded-full origin-left animate-[grow_1.5s_ease-out"
                  style={{ width: skill.level + "%" }}
                />
              </div>

              <div className="text-right mt-1">
                <span className="text-sm text-muted-foreground">
                  {skill.level}%
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
