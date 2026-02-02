'use client';

import Image from "next/image";
import { ArrowRight } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center">
      {/* Image de fond */}
      <div className="absolute inset-0">
        <Image
          src="/image5.jpg"
          alt="Campus JFN-HIU"
          fill
          priority
          className="object-cover"
        />
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/55" />
      </div>

      {/* Contenu */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-serif font-bold text-white mb-6 leading-tight">
          Transformez votre avenir avec <br />
          <span className="text-red-500">JFN-HUI</span>
        </h1>

        <p className="text-base sm:text-lg lg:text-xl text-gray-200 max-w-3xl mx-auto mb-10 leading-relaxed">
          Découvrez des parcours éducatifs innovants et des opportunités
          internationales pour bâtir une carrière d’exception en ingénierie,
          management, IT et bien plus encore.
        </p>

        <div className="flex justify-center">
          <button className="inline-flex items-center gap-3 px-8 py-3 bg-red-600 text-white rounded-md 
                             hover:bg-red-700 transition text-base font-medium">
            S’inscrire maintenant
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
}
