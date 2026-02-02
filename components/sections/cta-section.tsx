import Image from "next/image";

export default function CtaSection() {
  return (
    <section
      id="contact"
      className="relative py-24 flex items-center justify-center"
    >
      {/* Image de fond */}
      <div className="absolute inset-0">
        <Image
          src="/image4.jpg"
          alt="Étudiants JFN-HIU"
          fill
          className="object-cover"
          priority
        />
        {/* Overlay sombre */}
        <div className="absolute inset-0 bg-black/65"></div>
      </div>

      {/* Contenu */}
      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center text-white">
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold mb-6">
          Prêt à transformer votre avenir&nbsp;?
        </h2>

        <p className="text-base sm:text-lg text-gray-200 mb-10 max-w-2xl mx-auto">
          Rejoignez des milliers d’étudiants qui ont réalisé leurs ambitions
          professionnelles grâce à nos formations de qualité.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button className="px-8 py-3 bg-red-600 text-white rounded-md hover:bg-red-700 transition font-medium">
            Demander une admission
          </button>

          <button className="px-8 py-3 border border-white text-white rounded-md hover:bg-white hover:text-gray-900 transition font-medium">
            Consulter les formations
          </button>
        </div>

        <p className="text-gray-300 text-sm mt-8">
          Contactez-nous pour découvrir le programme qui vous convient.
        </p>
      </div>
    </section>
  );
}
