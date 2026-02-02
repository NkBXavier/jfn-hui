export default function FormationCard({ title, description, tags }: any) {
  return (
    <div className="bg-white border rounded-lg p-6 shadow-sm hover:shadow-md transition">
      <h4 className="font-semibold mb-3">{title}</h4>

      <p className="text-sm text-gray-600 mb-4">{description}</p>

      <div className="flex items-center justify-between">
        <div className="flex flex-wrap gap-2">
          {tags.map((tag: string, index: number) => (
            <span
              key={index}
              className="text-xs bg-yellow-100 text-yellow-700 px-2 py-1 rounded"
            >
              {tag}
            </span>
          ))}
        </div>

        <button className="text-sm text-red-600 border border-red-300 px-3 py-1 rounded hover:bg-red-50">
          En savoir plus
        </button>
      </div>
    </div>
  );
}
