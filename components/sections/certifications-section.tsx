import Image from "next/image";

const certifications = [
  {
    title: "Google Cloud Certified",
    description:
      "Maîtrisez les services du cloud computing de Google et devenez un expert reconnu.",
    image: "/images/certifications/google-cloud.png",
  },
  {
    title: "Cisco Certified Network Associate",
    description:
      "Acquérez les compétences fondamentales en réseaux pour les carrières en informatique.",
    image: "/images/certifications/cisco.png",
  },
  {
    title: "Microsoft Certified: Azure Administrator",
    description:
      "Gérez les implémentations, le monitoring et les identités dans les environnements Azure.",
    image: "/images/certifications/azure.png",
  },
  {
    title: "AWS Certified Solutions Architect – Associate",
    description:
      "Concevez des systèmes distribués sur la plateforme Amazon Web Services (AWS).",
    image: "/images/certifications/aws.png",
  },
  {
    title: "Full Stack Web Developer",
    description:
      "Développez des applications web complètes, du front-end au back-end.",
    image: "/images/certifications/fullstack.png",
  },
  {
    title: "UI/UX Designer Certification",
    description:
      "Créez des expériences utilisateur intuitives et des interfaces visuellement attrayantes.",
    image: "/images/certifications/uiux.png",
  },
  {
    title: "Adobe Certified Professional",
    description:
      "Maîtrisez les logiciels Adobe pour la création graphique et multimédia.",
    image: "/images/certifications/adobe.png",
  },
  {
    title: "iOS Mobile Development Coding",
    description:
      "Développez des applications natives pour iPhone et iPad avec Swift et Xcode.",
    image: "/images/certifications/ios.png",
  },
];

export default function CertificationsSection() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <h2 className="text-3xl font-serif text-center mb-3">
          Certifications Internationales
        </h2>
        <p className="text-center text-gray-600 max-w-3xl mx-auto mb-14">
          JFN-HIU vous prépare aux certifications les plus reconnues mondialement.
          Validez vos compétences et démarquez-vous sur le marché du travail
          international.
        </p>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {certifications.map((cert, index) => (
            <div
              key={index}
              className="border rounded-lg p-6 text-center shadow-sm hover:shadow-md transition"
            >
              <div className="relative w-20 h-20 mx-auto mb-4">
                <Image
                  src={cert.image}
                  alt={cert.title}
                  fill
                  className="object-contain"
                />
              </div>

              <h3 className="font-semibold mb-3 text-sm">
                {cert.title}
              </h3>

              <p className="text-sm text-gray-600 mb-5">
                {cert.description}
              </p>

              <button className="text-sm border px-4 py-2 rounded hover:bg-gray-50">
                En savoir plus
              </button>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center">
          <button className="bg-red-600 text-white px-6 py-3 rounded-md hover:bg-red-700 transition">
            Demander plus d’informations
          </button>
        </div>
      </div>
    </section>
  );
}
