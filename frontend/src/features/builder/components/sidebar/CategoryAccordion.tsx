import { useId } from "react";
import type { CategoryMeta, LibraryComponent } from "../../types";
import { LibraryItem } from "./LibraryItem";

interface CategoryAccordionProps {
  category: CategoryMeta;
  components: LibraryComponent[];
  isOpen: boolean;
  onToggle: () => void;
  onSelectComponent: (componentId: string) => void;
}

export function CategoryAccordion({
  category,
  components,
  isOpen,
  onToggle,
  onSelectComponent,
}: CategoryAccordionProps) {
  const panelId = useId();

  return (
    <div className="border-b border-gray-200">
      <button
        type="button"
        aria-expanded={isOpen}
        aria-controls={panelId}
        onClick={onToggle}
        className="flex w-full items-center justify-between gap-2 px-4 py-3 text-left transition hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-gray-400"
      >
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium text-gray-900">
            {category.label}
          </span>
          {category.singleton && (
            <span className="rounded border border-gray-300 px-1.5 py-0.5 text-[10px] font-medium uppercase tracking-wider text-gray-400">
              Single
            </span>
          )}
        </div>

        <svg
          aria-hidden="true"
          viewBox="0 0 20 20"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          className={`h-4 w-4 text-gray-400 transition-transform duration-150 ${
            isOpen ? "rotate-180 text-gray-900" : ""
          }`}
        >
          <path d="M6 8l4 4 4-4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      {isOpen && (
        <div id={panelId} className="space-y-2.5 bg-gray-50/40 px-4 pb-4 pt-2">
          {components.map((component) => (
            <LibraryItem
              key={component.id}
              component={component}
              isSingleton={category.singleton}
              onSelect={onSelectComponent}
            />
          ))}
        </div>
      )}
    </div>
  );
}
