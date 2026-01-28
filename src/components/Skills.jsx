const skills = [
  "React",
  "Next.js",
  "JavaScript",
  "TypeScript",
  "Redux",
  "Tailwind CSS",
  "Material UI",
  "REST APIs",
  "Git",
  "CI/CD",
];

export default function Skills() {
  return (
    <section id="skills" className="py-20 bg-gray-800">
      <h2 className="text-3xl font-bold text-center mb-10">Skills</h2>
      <div className="max-w-4xl mx-auto grid grid-cols-2 md:grid-cols-5 gap-6 px-6">
        {skills.map((skill) => (
          <div
            key={skill}
            className="bg-gray-900 p-4 text-center rounded shadow"
          >
            {skill}
          </div>
        ))}
      </div>
    </section>
  );
}
