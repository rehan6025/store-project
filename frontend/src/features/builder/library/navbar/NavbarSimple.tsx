import { EditableText } from "../../components/canvas/EditableText";
import type { LibraryComponentProps } from "../../types";

export function NavbarSimple({ content, onEdit }: LibraryComponentProps) {
  return (
    <header className="border-b border-gray-200 bg-white text-gray-900">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-4">
        <div className="flex items-center gap-2.5">
          <span
            aria-hidden="true"
            className="flex h-8 w-8 items-center justify-center rounded-md bg-gray-900 text-xs font-bold tracking-wider text-white"
          >
            {(content.brand ?? "S").trim().charAt(0).toUpperCase() || "S"}
          </span>
          <EditableText
            value={content.brand ?? ""}
            onChange={(val) => onEdit("brand", val)}
            ariaLabel="Navbar brand name"
            className="text-base font-semibold tracking-tight text-gray-900"
          />
        </div>

        <nav aria-label="Primary navigation" className="flex flex-wrap items-center gap-6 text-sm">
          <EditableText
            value={content.link1 ?? ""}
            onChange={(val) => onEdit("link1", val)}
            ariaLabel="Navbar link 1"
            className="text-gray-600 hover:text-gray-900"
          />
          <EditableText
            value={content.link2 ?? ""}
            onChange={(val) => onEdit("link2", val)}
            ariaLabel="Navbar link 2"
            className="text-gray-600 hover:text-gray-900"
          />
          <EditableText
            value={content.link3 ?? ""}
            onChange={(val) => onEdit("link3", val)}
            ariaLabel="Navbar link 3"
            className="text-gray-600 hover:text-gray-900"
          />
        </nav>

        <div className="inline-flex items-center rounded-md bg-gray-900 px-4 py-2 text-xs font-medium text-white">
          <EditableText
            value={content.ctaText ?? ""}
            onChange={(val) => onEdit("ctaText", val)}
            ariaLabel="Navbar action button"
            className="text-white"
          />
        </div>
      </div>
    </header>
  );
}
