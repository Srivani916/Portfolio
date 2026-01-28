const projects = [
  {
    title: "Kaman",
    tech: ["React", "TypeScript", "Redux", "MUI"],
    highlights: [
      "Built scalable enterprise modules used by multiple business units",
      "Improved page load performance and component reusability",
      "Implemented reusable UI patterns aligned with design systems",
    ],
    description:
      "Developed enterprise frontend applications for KAMAN Corporation, serving industrial automation and manufacturing businesses with optimized performance and reliability.",
  },
  {
    title: "Freestyle Libre – Abbott",
    tech: ["HTML", "CSS", "JavaScript", "jQuery"],
    highlights: [
      "Built responsive UI screens with API integrations",
      "Improved usability for healthcare professionals",
      "Maintained cross-browser compatibility",
    ],
    description:
      "Worked on healthcare-focused UI development for Abbott’s Freestyle Libre platform, contributing to responsive and accessible web interfaces used globally.",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-24 px-6">
      <h2 className="text-4xl font-bold text-center mb-14 text-white">
        Projects
      </h2>

      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10">
        {projects.map((project) => (
          <div
            key={project.title}
            className="bg-gray-900/60 border border-gray-800 rounded-2xl p-8 transition hover:-translate-y-1 hover:shadow-[0_0_40px_-10px_rgba(99,102,241,0.4)]"
          >
            {/* Project Title */}
            <h3 className="text-2xl font-semibold text-white mb-2">
              {project.title}
            </h3>

            {/* Tech Stack */}
            <div className="flex flex-wrap gap-2 mb-4">
              {project.tech.map((tech) => (
                <span
                  key={tech}
                  className="text-xs px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-400 border border-indigo-500/20"
                >
                  {tech}
                </span>
              ))}
            </div>

            {/* Highlights */}
            <ul className="space-y-2 text-gray-300 text-sm mb-4 list-disc pl-5">
              {project.highlights.map((point, index) => (
                <li key={index}>{point}</li>
              ))}
            </ul>

            {/* Description */}
            <p className="text-gray-400 text-sm leading-relaxed">
              {project.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
