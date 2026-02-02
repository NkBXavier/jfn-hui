export default function HeroSection() {
  return (
    <section id="about" className="min-h-[80vh] flex items-center bg-white mt-10">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        
        {/* Texte */}
        <div>
          <h2 className="text-4xl font-bold text-red-700 mb-6">
            Présentation courte de JFN-HUI
          </h2>

          <p className="text-gray-700 leading-relaxed mb-4">
            JFN-HUI est une institution universitaire internationale 
            d’excellence dédiée à la formation de leaders, d’ingénieurs et de 
            managers capables de répondre aux défis du monde moderne. À travers 
            ses écoles spécialisées en ingénierie, technologies numériques, 
            management et entrepreneuriat, JFN-HUI propose des formations 
            innovantes, professionnalisantes et orientées vers l’employabilité.
          </p>

          <p className="text-gray-700 leading-relaxed">
            Grâce à des partenariats académiques et professionnels à l’international, nos diplômés accèdent à des opportunités de carrière en Afrique, en Europe et en Amérique du Nord.

JFN-HUI forme ainsi des professionnels compétents, responsables et engagés, prêts à impacter durablement leur environnement et à contribuer au développement des sociétés de demain.
          </p>
        </div>

        {/* Image */}
        <div className="flex justify-center">
          <img
            src="/image2.jpg"
            alt="Étudiants travaillant ensemble"
            className="rounded-lg shadow-md max-w-md w-full object-cover"
          />
        </div>

      </div>
    </section>
  );
}
