"use client";

import { useState } from "react";
import FormationCard from "./FormationCard";

export default function FormationAccordion({ level, items }: any) {
  const [open, setOpen] = useState(true);

  return (
    <div className="mb-10">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex justify-between items-center text-left font-semibold mb-6"
      >
        {level}
        <span>{open ? "▲" : "▼"}</span>
      </button>

      {open && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((item: any, index: number) => (
            <FormationCard key={index} {...item} />
          ))}
        </div>
      )}
    </div>
  );
}
