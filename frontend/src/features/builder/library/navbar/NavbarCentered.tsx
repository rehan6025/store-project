import { EditableText } from "../../components/canvas/EditableText";
import type { LibraryComponentProps } from "../../types";

export function NavbarCentered({ content, onEdit }: LibraryComponentProps) {
  return (
    <header className="border-b border-gray-200 bg-white text-gray-900">
      <div className="border-b border-gray-100 bg-gray-50 px-6 py-1.5 text-center text-xs text-gray-600">
        <EditableText
          value={content.announcement ?? ""}
          onChange={(val) => onEdit("announcement", val)}
          ariaLabel="Navbar announcement"
        />
      </div>

      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-3 px-6 py-4 sm:grid-cols-3">
        <nav aria-label="Left navigation" className="flex items-center gap-5 text-sm">
          <EditableText
            value={content.link1 ?? ""}
            onChange={(val) => onEdit("link1", val)}
            ariaLabel="Navbar left link 1"
            className="text-gray-600 hover:text-gray-900"
          />
          <EditableText
            value={content.link2 ?? ""}
            onChange={(val) => onEdit("link2", val)}
            ariaLabel="Navbar left link 2"
            className="text-gray-600 hover:text-gray-900"
          />
        </nav>

        <div className="sm:text-center">
          <EditableText
            value={content.brand ?? ""}
            onChange={(val) => onEdit("brand", val)}
            ariaLabel="Navbar centered brand"
            className="text-lg font-semibold tracking-widest text-gray-900 uppercase"
          />
        </div>

        <nav
          aria-label="Right navigation"
          className="flex items-center gap-5 text-sm sm:justify-end"
        >
          <EditableText
            value={content.link3 ?? ""}
            onChange={(val) => onEdit("link3", val)}
            ariaLabel="Navbar right link 1"
            className="text-gray-600 hover:text-gray-900"
          />
          <span className="rounded-md border border-gray-400 px-3 py-1 text-xs font-medium text-gray-900">
            <EditableText
              value={content.link4 ?? ""}
              onChange={(val) => onEdit("link4", val)}
              ariaLabel="Navbar right action"
            />
          </span>
        </nav>
      </div>
    </header>
  );
}
