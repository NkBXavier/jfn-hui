"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

interface FormationItem {
  title: string;
  description: string;
  duration: string;
}

interface FormationAccordionProps {
  level: string;
  items: FormationItem[];
}

export default function FormationAccordion({
  level,
  items,
}: FormationAccordionProps) {
  const [isOpen, setIsOpen] = useState(false);

  const levelColors: { [key: string]: string } = {
    HND: "bg-blue-100 text-blue-900",
    "DUT/Licence": "bg-green-100 text-green-900",
    Master: "bg-purple-100 text-purple-900",
  };

  return (
    <div className="mb-6 border rounded-lg overflow-hidden bg-white">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between p-6 hover:bg-gray-50 transition"
      >
        <div className="flex items-center gap-4">
          <span
            className={`px-3 py-1 rounded-full text-sm font-semibold ${levelColors[level]}`}
          >
            {level}
          </span>
          <span className="text-lg font-semibold text-gray-900">
            {items.length} formations
          </span>
        </div>
        <ChevronDown
          className={`w-6 h-6 text-gray-600 transition-transform ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>

      {isOpen && (
        <div className="border-t">
          {items.map((item, index) => (
            <div key={index} className="p-6 border-b last:border-b-0 bg-gray-50">
              <h3 className="font-semibold text-gray-900 mb-2">{item.title}</h3>
              <p className="text-sm text-gray-600 mb-2">{item.description}</p>
              <span className="text-xs font-medium text-gray-500">
                Durée: {item.duration}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
