import { projects } from "../Data/Projects";

export default function Projects() {
  return (
    <section id="projects" className="py-20 bg-gray-800 px-6">
      <h2 className="text-3xl font-bold text-center mb-10">Projects</h2>
      <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-6">
        {projects.map((p) => (
          <div key={p.title} className="bg-gray-900 p-6 rounded">
            <h3 className="text-xl font-semibold mb-2">{p.title}</h3>
            <p className="text-sm text-indigo-400 mb-2">{p.tech}</p>
            <p className="text-gray-400">{p.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
