import Image from "next/image";

const schools = [
  {
    title: "Programmes d'Échange Erasmus+",
    description:
      "Participez à des échanges universitaires avec nos partenaires européens pour une expérience culturelle et académique unique.",
    image: "/erasmus.webp",
  },
  {
    title: "Stages Internationaux",
    description:
      "Effectuez des stages dans des entreprises partenaires à l'étranger pour acquérir une expérience professionnelle précieuse et développer votre réseau.",
    image: "/image3.jpg",
  },
  {
    title: "Doubles Diplômes avec Universités Partenaires",
    description:
      "Obtenez un double diplôme en étudiant une partie de votre cursus dans l'une de nos prestigieuses universités partenaires internationales.",
    image: "/image1.jpg",
  },
  {
    title: "Admissions Directes en 3ème Année",
    description:
      "Possibilité d'admission directe en 3ème année dans des établissements partenaires en France, Irlande, UK, USA et Canada après un cursus validé.",
    image: "/groupe.jpg",
  },
];

export default function OpportunitiesSection() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        {/* Titre */}
        <h2 className="text-3xl md:text-4xl font-serif text-center mb-14">
          Opportunités Internationales
        </h2>

        {/* Grille des cartes */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 justify-items-center">
          {schools.map((school, index) => (
            <div
              key={index}
              className="w-full max-w-md bg-white rounded-xl border shadow-sm overflow-hidden hover:shadow-md transition"
            >
              {/* Image */}
              <div className="relative w-full h-56">
                <Image
                  src={school.image}
                  alt={school.title}
                  fill
                  className="object-cover"
                  priority={index === 0}
                />
              </div>

              {/* Contenu */}
              <div className="p-6 text-center">
                <h3 className="text-lg font-semibold mb-3">
                  {school.title}
                </h3>

                <p className="text-gray-600 text-sm mb-6">
                  {school.description}
                </p>

                <button className="px-6 py-2 border border-gray-300 rounded-md text-sm text-red-600 hover:bg-red-50 transition">
                  Découvrir l'école
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
