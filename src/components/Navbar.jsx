export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full bg-gray-950/80 backdrop-blur border-b border-gray-800 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <h1 className="text-xl font-bold text-white">
          Srivani<span className="text-indigo-500">.dev</span>
        </h1>

        <div className="space-x-6 text-gray-300 hidden md:block">
          <a href="#skills" className="hover:text-indigo-400">Skills</a>
          <a href="#experience" className="hover:text-indigo-400">Experience</a>
          <a href="#projects" className="hover:text-indigo-400">Projects</a>
          <a href="#contact" className="hover:text-indigo-400">Contact</a>
        </div>
      </div>
    </nav>
  );
}
