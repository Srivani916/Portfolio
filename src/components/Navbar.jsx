export default function Navbar() {
  return (
    <nav className="fixed w-full bg-gray-900 border-b border-gray-800 z-50">
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between">
        <h1 className="text-xl font-bold">Srivani.dev</h1>
        <div className="space-x-6 text-gray-300">
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>
      </div>
    </nav>
  );
}
