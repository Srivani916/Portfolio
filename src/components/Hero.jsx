export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center text-center px-6"
    >
      {/* Background glow */}
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/10 via-transparent to-purple-500/10 blur-3xl" />

      <div className="relative max-w-4xl">
        <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
          Hi, I’m <span className="text-indigo-400">Srivani</span>
        </h1>

        {/* Role badges */}
        <div className="flex flex-wrap justify-center gap-3 mb-6">
          {["Frontend Developer", "React", "TypeScript", "JavaScript"].map(
            (item) => (
              <span
                key={item}
                className="px-4 py-1 rounded-full text-sm bg-white/5 border border-white/10 text-gray-300"
              >
                {item}
              </span>
            )
          )}
        </div>

        <p className="text-gray-400 text-lg mb-8">
          Frontend Developer with <strong>4+ years of experience</strong> building
          scalable, high-performance web applications using React and modern
          frontend technologies.
        </p>

        {/* Buttons */}
        <div className="flex justify-center gap-4">
          <a
            href="/Srivani_Frontend_Developer.pdf"
            download
            className="px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 transition text-white"
          >
            Download Resume
          </a>

          <a
            href="#contact"
            className="px-6 py-3 rounded-xl border border-indigo-500 text-indigo-400 hover:bg-indigo-500/10 transition"
          >
            Contact Me
          </a>
        </div>
      </div>
    </section>
  );
}
