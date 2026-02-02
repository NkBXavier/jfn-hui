"use client";

import { useState } from "react";

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState(0);

  const faqs = [
    {
      question: "Quelles sont les conditions d'admission ?",
      answer: "Les conditions d'admission varient selon le niveau et la formation. Généralement, nous acceptons les candidats avec un baccalauréat ou équivalent pour les formations HND et DUT. Les masters nécessitent une licence ou diplôme équivalent.",
    },
    {
      question: "Quels sont les débouchés professionnels ?",
      answer: "Nos formations préparent les étudiants à des carrières dans divers domaines. Nos diplômés occupent des postes dans l'administration, l'industrie, le commerce, et d'autres secteurs avec des salaires compétitifs.",
    },
    {
      question: "Quelle est la durée des formations ?",
      answer: "La durée varie selon le niveau : HND (2 ans), DUT/Licence (3 ans), et Master (2 ans). Des formations accélérées ou en alternance peuvent être proposées selon votre situation.",
    },
    {
      question: "Y a-t-il des stages ou périodes de pratique ?",
      answer: "Oui ! Toutes nos formations incluent des stages obligatoires en entreprise. Ces expériences pratiques vous permettent d'appliquer vos connaissances et de construire votre réseau professionnel.",
    },
    {
      question: "Proposez-vous des bourses ou aides financières ?",
      answer: "Nous proposons plusieurs options de financement incluant des bourses d'excellence, des plans de paiement échelonnés, et des partenariats avec des institutions de microfinance.",
    },
    {
      question: "Comment postuler pour une formation ?",
      answer: "Vous pouvez soumettre votre candidature en ligne sur notre site web. Après examen de votre dossier, vous serez convoqué pour un entretien. Le délai de réponse est généralement de 2 à 3 semaines.",
    },
  ];

  return (
    <section id="faq" className="py-20 bg-gray-50">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Questions Fréquemment Posées</h2>
          <p className="text-xl text-gray-600 text-balance">
            Trouvez les réponses aux questions courantes sur nos formations et conditions d'admission.
          </p>
        </div>
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div key={index} className="border border-gray-200 rounded-lg overflow-hidden bg-white">
              <button
                onClick={() => setOpenIndex(openIndex === index ? -1 : index)}
                className="w-full px-6 py-4 flex items-center justify-between hover:bg-gray-50 transition"
              >
                <span className="text-left font-semibold text-gray-900">{faq.question}</span>
                <span className={`text-xl font-semibold text-gray-600 transition ${openIndex === index ? "rotate-180" : ""}`}>
                  ▼
                </span>
              </button>
              {openIndex === index && (
                <div className="px-6 py-4 bg-gray-50 border-t border-gray-200">
                  <p className="text-gray-700">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
