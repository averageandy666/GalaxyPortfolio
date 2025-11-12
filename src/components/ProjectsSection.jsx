import React from "react";
import { Github } from "lucide-react";
import { ArrowRight } from "lucide-react";

const projects = [
  {
    id: 1,
    title: "LeXure",
    description:
      "A collaborative course management app built with <b>Spring Boot</b> and <b>Java</b>. It allows instructors to create quizzes, students to participate, and everyone to stay organized. I worked on backend logic and REST API testing using RestAssured.",
    image: "public/projects/Lexure.png",
    tags: ["Java", "Spring Boot", "REST API", "JUnit", "Maven"],
    githubURL: "#",
  },
  {
    id: 2,
    title: "CyBot Navigation",
    description:
      "An autonomous robot using ultrasonic and IR sensors to detect and avoid obstacles. Integrated sensor readings with UART debugging and LCD display feedback. Programmed in C using MPLAB X IDE for precise control and navigation.",
    image: "public/projects/cybot.jpg",
    tags: ["C", "Ultrasonic Sensors", "IR Sensors", "UART"],
    githubURL: "#",
  },
  {
    id: 3,
    title: "Splash&Dash Store",
    description:
      "An intuitive and stylish online store designed for effortless shopping. Featuring smooth navigation and a modern layout, this project demonstrates my skills in creating engaging e-commerce experiences. Built with React and Tailwind CSS.",
    image: "public/projects/splash_dash_1.png",
    tags: ["React", "Tailwind CSS", "JavaScript", "E-commerce", "UI/UX"],
    githubURL: "#",
  },
  {
    id: 4,
    title: "Computer Architecture Simulator",
    description:
      "Designed and tested core RISC-V processor components in VHDL, including the ALU, control logic, and memory system, to explore how hardware executes instructions. Simulated and verified functionality using QuestaSim.",
    image: "public/projects/cpre381_img.png",
    tags: ["VHDL", "RISC-V", "QuestaSim", "Digital Logic", "FPGA"],
    githubURL: "#",
  },
  {
    id: 5,
    title: "Personal Portfolio Website",
    description:
      "A sleek and modern personal portfolio website built with React and Tailwind CSS, showcasing my projects, skills, and professional experience in a visually appealing, interactive, and fully responsive design for all devices.",
    image: "#",
    tags: ["React", "Tailwind CSS", "JavaScript", "Web Design", "Responsive"],
    githubURL: "#",
  },
  {
    id: 6,
    title: "Weather Dashboard",
    description:
      "A dynamic weather dashboard that fetches real-time data from a public API. Built with HTML, CSS, and JavaScript, it provides users with current weather conditions, forecasts, and interactive features for an engaging experience.",
    image: "#",
    tags: ["HTML", "CSS", "JavaScript", "API Integration", "Web Development"],
    githubURL: "#",
  },
];

export const ProjectSection = () => {
  return (
    <section id="projects" className="py-24 px-4 relative">
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
          Featured <span className="text-primary"> Projects</span>
        </h2>

        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          Here are some of my recent projects showcasing my skills and
          experience. Each project was carefully crafted to demonstrate my
          abilities in various technologies and problem-solving approaches.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div
              key={project.id}
              className="group bg-card rounded-lg overflow-hidden shadow-xs card-hover relative"
            >
              <div className="h-48 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>

              <div className="p-6">
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-1 text-xs font-medium border rounded-full bg-secondary text-secondary-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <h3 className="text-xl font-semibold mb-1">{project.title}</h3>
                <p className="text-muted-foreground text-sm mb-16">
                  {project.description}
                </p>
              </div>

              <div className="absolute bottom-6 left-6 flex space-x-3">
                <a
                  href={project.githubURL}
                  target="_blank"
                  rel="noreferrer"
                  className="text-foreground/80 hover:text-primary transition-colors duration-300"
                >
                  <Github />
                </a>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <a
            className="cosmic-button w-fit flex items-center mx-auto gap-2"
            href="https://github.com/averageandy666"
            target="_blank"
            rel="noreferrer"
          >
            Check My Github <ArrowRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
};
