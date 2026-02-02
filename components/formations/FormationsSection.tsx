"use client";

import { useState } from "react";
import { formations } from "./formationsData";
import FormationAccordion from "./FormationAccordion";

export default function FormationsSection() {
  const [filter, setFilter] = useState("Tout");
  const [search, setSearch] = useState("");

  const filteredFormations = formations.filter(
    (f) =>
      (filter === "Tout" || f.school === filter) &&
      f.items.some((i: any) =>
        i.title.toLowerCase().includes(search.toLowerCase())
      )
  );

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-2xl font-serif text-center mb-8">
          Nos Formations par école
        </h2>

        {/* Search */}
        <div className="flex justify-center mb-6">
          <input
            type="text"
            placeholder="Rechercher une formation..."
            className="border rounded-md px-4 py-2 w-full max-w-md"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {/* Filters */}
        <div className="flex justify-center gap-3 mb-12">
          {["Tout", "JFNEI", "JFEME", "JFNESI"].map((btn) => (
            <button
              key={btn}
              onClick={() => setFilter(btn)}
              className={`px-4 py-1 rounded text-sm border ${
                filter === btn
                  ? "bg-red-600 text-white"
                  : "bg-white text-gray-700"
              }`}
            >
              {btn}
            </button>
          ))}
        </div>

        {/* Accordions */}
        {filteredFormations.map((formation, index) => (
          <FormationAccordion
            key={index}
            level={formation.level}
            items={formation.items}
          />
        ))}
      </div>
    </section>
  );
}
