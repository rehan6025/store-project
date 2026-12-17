import type { ProductGridProps } from "../types";

export function ProductGrid({ title, columns = 3, categoryId }: ProductGridProps) {
  const placeholderCount = columns * 2;
  const gridColsClass =
    { 2: "sm:grid-cols-2", 3: "sm:grid-cols-3", 4: "sm:grid-cols-4" }[columns] ?? "sm:grid-cols-3";

  return (
    <section className="px-6 py-16">
      {title && (
        <h2 className="mb-10 text-center text-2xl font-[var(--font-heading)] font-semibold text-[var(--color-text)] md:text-3xl">
          {title}
        </h2>
      )}
      <div className={`grid grid-cols-1 ${gridColsClass} mx-auto max-w-6xl gap-6`}>
        {Array.from({ length: placeholderCount }).map((_, i) => (
          <div key={i} className="overflow-hidden rounded-xl border border-gray-200 shadow-sm">
            <div className="aspect-square bg-gray-100" />
            <div className="p-4">
              <div className="mb-2 h-4 w-3/4 rounded bg-gray-200" />
              <div className="h-4 w-1/3 rounded bg-gray-200" />
            </div>
          </div>
        ))}
      </div>
      <p className="mt-4 text-center text-xs text-gray-400">
        category: {categoryId} (real products load from the API later)
      </p>
    </section>
  );
}
