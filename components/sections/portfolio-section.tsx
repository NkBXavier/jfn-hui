export default function PortfolioSection() {
  const projects = [
    {
      title: "Project Alpha",
      category: "Web Design",
      image: "/placeholder.svg?height=300&width=400",
    },
    {
      title: "Project Beta",
      category: "Development",
      image: "/placeholder.svg?height=300&width=400",
    },
    {
      title: "Project Gamma",
      category: "Branding",
      image: "/placeholder.svg?height=300&width=400",
    },
    {
      title: "Project Delta",
      category: "Consulting",
      image: "/placeholder.svg?height=300&width=400",
    },
    {
      title: "Project Epsilon",
      category: "Development",
      image: "/placeholder.svg?height=300&width=400",
    },
    {
      title: "Project Zeta",
      category: "Strategy",
      image: "/placeholder.svg?height=300&width=400",
    },
  ];

  return (
    <section id="portfolio" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Portfolio</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto text-balance">
            Showcasing our finest work and successful client collaborations.
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div key={index} className="group cursor-pointer">
              <div className="relative overflow-hidden rounded-lg bg-gray-200 aspect-video mb-4">
                <img
                  src={project.image || "/placeholder.svg"}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">{project.title}</h3>
              <p className="text-gray-600">{project.category}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
