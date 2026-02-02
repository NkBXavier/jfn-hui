export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex-shrink-0">
            <h1 className="text-2xl font-bold text-gray-900">JFN-HUI</h1>
          </div>
          <nav className="hidden md:flex items-center gap-8">
            <a href="#about" className="text-gray-600 hover:text-gray-900 transition">
              A Propos
            </a>
            <a href="#schools" className="text-gray-600 hover:text-gray-900 transition">
              Nos Ecoles
            </a>
            <a href="#formations" className="text-gray-600 hover:text-gray-900 transition">
              Formations
            </a>
            <a href="#faq" className="text-gray-600 hover:text-gray-900 transition">
              FAQ
            </a>
            <a href="#contact" className="px-4 py-2 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition">
              Contact
            </a>
          </nav>
        </div>
      </div>
    </header>
  );
}
