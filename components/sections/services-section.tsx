import Image from "next/image";

const schools = [
  {
    title: "JFNEI — School of Digital and Innovation",
    description:
      "Formant les leaders technologiques de demain avec des programmes d’ingénierie innovants et",
    image: "/digital.jpg",
  },
  {
    title: "JFEME — School of Management and Entrepreneurship",
    description:
      "Un pôle d'excellence pour les études internationales, offrant des doubles diplômes et",
    image: "/management.jpg",
  },
  {
    title: "JFNESI — Higher School of Engineering",
    description:
      "Des classes préparatoires intensives et des formations professionnelles pour une insertion",
    image: "/ingenieurie.jpg",
  },
];

export default function ExcellenceSchools() {
  return (
    <section id="schools" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Title */}
        <h2 className="text-3xl md:text-4xl font-serif text-center mb-14">
          Nos Écoles d’Excellence
        </h2>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {schools.map((school, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-sm border overflow-hidden hover:shadow-md transition"
            >
              <div className="relative h-56 w-full">
                <Image
                  src={school.image || "/placeholder.svg"}
                  alt={school.title}
                  fill
                  className="object-cover"
                />
              </div>

              <div className="p-6">
                <h3 className="text-lg font-semibold mb-3">
                  {school.title}
                </h3>
                <p className="text-gray-600 text-sm mb-6">
                  {school.description}
                </p>

                <button className="px-5 py-2 border border-gray-300 rounded-md text-sm text-red-600 hover:bg-red-50 transition">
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
