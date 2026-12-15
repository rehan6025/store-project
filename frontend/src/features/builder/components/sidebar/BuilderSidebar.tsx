import { useState } from "react";
import { CATEGORIES, getComponentsByCategory } from "../../library";
import { useBuilderStore } from "../../store";
import type { CategoryId } from "../../types";
import { CategoryAccordion } from "./CategoryAccordion";

export function BuilderSidebar() {
  const addComponent = useBuilderStore((state) => state.addComponent);
  const [openCategories, setOpenCategories] = useState<Record<CategoryId, boolean>>({
    navbar: true,
    hero: false,
    "product-section": false,
    footer: false,
  });

  function handleToggle(categoryId: CategoryId) {
    setOpenCategories((prev) => ({
      ...prev,
      [categoryId]: !prev[categoryId],
    }));
  }

  return (
    <aside
      aria-label="Component library"
      className="flex w-72 shrink-0 flex-col border-r border-gray-200 bg-white"
    >
      <div className="border-b border-gray-200 px-4 py-4">
        <p className="text-[11px] font-medium uppercase tracking-widest text-gray-400">
          Components
        </p>
        <h2 className="mt-1 text-sm font-semibold tracking-tight text-gray-900">
          Page Sections
        </h2>
        <p className="mt-1 text-xs text-gray-400">
          Click a section below to add it to your site canvas.
        </p>
      </div>

      <div className="flex-1 overflow-y-auto">
        {CATEGORIES.map((category) => (
          <CategoryAccordion
            key={category.id}
            category={category}
            components={getComponentsByCategory(category.id)}
            isOpen={openCategories[category.id]}
            onToggle={() => handleToggle(category.id)}
            onSelectComponent={addComponent}
          />
        ))}
      </div>
    </aside>
  );
}
