import { useState } from "react";
import { getCategoriesForPage, getComponentsByCategory } from "../../library";
import { useBuilderStore } from "../../store";
import type { BuilderPageMode, CategoryId } from "../../types";
import { CategoryAccordion } from "./CategoryAccordion";

interface BuilderSidebarProps {
  activePage: BuilderPageMode;
}

export function BuilderSidebar({ activePage }: BuilderSidebarProps) {
  const addComponent = useBuilderStore((state) => state.addComponent);
  const categories = getCategoriesForPage(activePage);

  const [openCategories, setOpenCategories] = useState<Record<CategoryId, boolean>>({
    navbar: true,
    hero: false,
    "product-section": false,
    "product-overview": true,
    "product-details": false,
    "product-social": false,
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
      aria-label={
        activePage === "product"
          ? "Product page component library"
          : "Site component library"
      }
      className="flex w-72 shrink-0 flex-col border-r border-gray-200 bg-white"
    >
      <div className="border-b border-gray-200 px-4 py-4">
        <p className="text-[11px] font-medium uppercase tracking-widest text-gray-400">
          {activePage === "product" ? "Product Components" : "Components"}
        </p>
        <h2 className="mt-1 text-sm font-semibold tracking-tight text-gray-900">
          {activePage === "product" ? "Product Page Sections" : "Page Sections"}
        </h2>
        <p className="mt-1 text-xs text-gray-400">
          {activePage === "product"
            ? "Click a section below to design your product page."
            : "Click a section below to add it to your site canvas."}
        </p>
      </div>

      <div className="flex-1 overflow-y-auto">
        {categories.map((category) => (
          <CategoryAccordion
            key={category.id}
            category={category}
            components={getComponentsByCategory(category.id)}
            isOpen={openCategories[category.id]}
            onToggle={() => handleToggle(category.id)}
            onSelectComponent={(componentId) =>
              addComponent(componentId, activePage)
            }
          />
        ))}
      </div>
    </aside>
  );
}
