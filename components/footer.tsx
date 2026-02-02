export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="text-white text-lg font-bold mb-4">Excellence Académique</h3>
            <p className="text-sm">Former les leaders de demain à travers des formations de qualité et reconnues internationalement.</p>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4">Nos Écoles</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#schools" className="hover:text-white transition">JFNEI</a></li>
              <li><a href="#schools" className="hover:text-white transition">JFEME</a></li>
              <li><a href="#schools" className="hover:text-white transition">JFNESI</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4">Ressources</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#formations" className="hover:text-white transition">Formations</a></li>
              <li><a href="#faq" className="hover:text-white transition">FAQ</a></li>
              <li><a href="#contact" className="hover:text-white transition">Nous Contacter</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4">Légal</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-white transition">Politique de Confidentialité</a></li>
              <li><a href="#" className="hover:text-white transition">Conditions d'Utilisation</a></li>
              <li><a href="#" className="hover:text-white transition">Mentions Légales</a></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-800 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm">&copy; 2026 Excellence Académique. Tous droits réservés.</p>
          <div className="flex gap-6">
            <a href="#" className="text-gray-400 hover:text-white transition">Facebook</a>
            <a href="#" className="text-gray-400 hover:text-white transition">LinkedIn</a>
            <a href="#" className="text-gray-400 hover:text-white transition">Instagram</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
