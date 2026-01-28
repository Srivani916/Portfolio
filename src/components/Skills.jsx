const skills = {
  Frontend: ["React", "Next.js", "JavaScript (ES6+)", "TypeScript"],
  "UI & Styling": ["Tailwind CSS", "Material UI" , "Bootstrap" ,"Sass", "HTML5","CSS3","jQuery"],
  "State & Data": ["Redux", "Context API","REST APIs", "Axios","GraphQL","FetchAPI"],
  "Testing & Quality": ["Jest (RTL)", "UI Testing","Playwright", "Lighthouse", "WCAG","ARIA"],
  "DevOps & Tools" : ["Git", "CI/CD","Webpack","Postman","VS Code","Npm/Yarn"],
};

export default function Skills() {
  return (
    <section id="skills" className="py-24 px-6">
      <h2 className="text-4xl font-bold text-center mb-16">Skills</h2>

      <div className="max-w-5xl mx-auto space-y-12">
        {Object.entries(skills).map(([group, items]) => (
          <div key={group}>
            <h3 className="text-xl font-semibold text-indigo-400 mb-6">
              {group}
            </h3>

            <div className="flex flex-wrap gap-4">
              {items.map((skill) => (
                <span
                  key={skill}
                  className="px-5 py-2 rounded-lg bg-black/40 border border-white/10 hover:border-indigo-500 transition"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
