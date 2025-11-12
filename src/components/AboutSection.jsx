import { Briefcase, Code, User } from "lucide-react";
import React from "react";

export const AboutSection = () => {
  return (
    <section id="about" className="py-24 px-4 relative">
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
          About <span className="text-primary">Me</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Left Column: Intro */}
          <div className="space-y-6">
            <h3 className="text-2xl font-semibold">
              Passionate Computer Engineering and Cybersecurity Student & Tech
              Creator
            </h3>

            <p className="text-muted-foreground">
              Hi! I'm a junior at Iowa State University majoring in Computer
              Engineering with a minor in Cybersecurity Engineering, planning to
              graduate in Fall 2026. I have hands-on experience in coding, web
              development, and computer engineering projects, with a focus on
              cybersecurity and software. I love exploring how technology works,
              solving problems creatively, and bringing innovative ideas to
              life. Through my projects and coursework, I enjoy combining
              creativity and technical skills to build solutions that are both
              functional and impactful.
            </p>

            <p className="text-muted-foreground">
              Beyond academics, I'm passionate about music, martial arts,
              swimming, pickleball, and traveling to new places. I'm excited to
              continue learning how cybersecurity shapes the future of
              technology, deepen my skills in web development and software
              engineering, and gain real-world experience through projects,
              internships, and collaborative work. I love discovering new ways
              to innovate and apply my knowledge to meaningful challenges both
              in and out of the classroom.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-4 justify-center">
              <a href="#contact" className="cosmic-button">
                Get In Touch
              </a>

              <a
                href="src/assets/Ashley_Resume_Fall_2025.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-2 rounded-full border border-primary text-primary hover:bg-primary/10 transition-colors duration-300 text-center"
              >
                Download Resume
              </a>
            </div>
          </div>

          {/* Right Column: Skills Cards */}
          <div className="grid grid-cols-1 gap-6">
            {/* Web Development Card */}
            <div className="gradient-border p-6 card-hover">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-full bg-primary/10">
                  <Code className="h-6 w-6 text-primary" />
                </div>
                <div className="text-left">
                  <h4 className="font-semibold text-lg">Web Development</h4>
                  <p className="text-muted-foreground">
                    I enjoy building interactive, user-friendly web
                    applications, including responsive sites, dynamic
                    front-ends, and full-stack projects. I love experimenting
                    with modern technologies, writing clean code, and turning
                    ideas into engaging experiences.
                  </p>
                </div>
              </div>
            </div>

            {/* UI/UX Design Card */}
            <div className="gradient-border p-6 card-hover">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-full bg-primary/10">
                  <User className="h-6 w-6 text-primary" />
                </div>
                <div className="text-left">
                  <h4 className="font-semibold text-lg">UI/UX Design</h4>
                  <p className="text-muted-foreground">
                    I'm passionate about UI/UX design, creating intuitive and
                    visually appealing interfaces. I focus on usability,
                    accessibility, and aesthetics, combining creativity and
                    functionality to deliver user-centric products.
                  </p>
                </div>
              </div>
            </div>

            {/* Project Management Card */}
            <div className="gradient-border p-6 card-hover">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-full bg-primary/10">
                  <Briefcase className="h-6 w-6 text-primary" />
                </div>
                <div className="text-left">
                  <h4 className="font-semibold text-lg">Project Management</h4>
                  <p className="text-muted-foreground">
                    At Iowa State University, I've gained experience in project
                    management by leading school projects and team assignments.
                    I enjoy coordinating tasks, setting clear goals, and
                    fostering collaboration to guide projects to success.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
