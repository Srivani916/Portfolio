export default function Hero() {
  return (
    <section className="h-screen flex items-center justify-center text-center px-6">
      <div>
        <h1 className="text-5xl font-bold mb-4">
          Hi, I'm <span className="text-indigo-500">Srivani</span>
        </h1>
        <p className="text-xl text-gray-400 mb-6">
          Frontend Developer | React | TypeScript
        </p>
        <p className="max-w-xl mx-auto text-gray-400 mb-8">
          4+ years of experience building scalable, high-performance web
          applications using React and modern frontend tools.
        </p>

        <div className="space-x-4">
          <a
            href="/resume.pdf"
            className="bg-indigo-600 px-6 py-3 rounded hover:bg-indigo-700"
          >
            Download Resume
          </a>
          <a
            href="#contact"
            className="border border-indigo-600 px-6 py-3 rounded hover:bg-indigo-600"
          >
            Contact Me
          </a>
        </div>
      </div>
    </section>
  );
}
