import { EditableText } from "../../components/canvas/EditableText";
import type { LibraryComponentProps } from "../../types";

export function FooterSimple({ content, onEdit }: LibraryComponentProps) {
  return (
    <footer className="border-t border-gray-200 bg-white px-6 py-8 text-gray-900">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
        <div>
          <EditableText
            value={content.brand ?? ""}
            onChange={(val) => onEdit("brand", val)}
            ariaLabel="Footer brand name"
            className="text-sm font-semibold tracking-tight text-gray-900"
          />
          <EditableText
            as="p"
            value={content.tagline ?? ""}
            onChange={(val) => onEdit("tagline", val)}
            ariaLabel="Footer tagline"
            className="mt-1 block text-xs text-gray-400"
          />
        </div>

        <nav
          aria-label="Footer links"
          className="flex flex-wrap items-center gap-6 text-xs text-gray-600"
        >
          <EditableText
            value={content.link1 ?? ""}
            onChange={(val) => onEdit("link1", val)}
            ariaLabel="Footer link 1"
          />
          <EditableText
            value={content.link2 ?? ""}
            onChange={(val) => onEdit("link2", val)}
            ariaLabel="Footer link 2"
          />
          <EditableText
            value={content.link3 ?? ""}
            onChange={(val) => onEdit("link3", val)}
            ariaLabel="Footer link 3"
          />
        </nav>

        <EditableText
          value={content.copyright ?? ""}
          onChange={(val) => onEdit("copyright", val)}
          ariaLabel="Footer copyright"
          className="text-xs text-gray-400"
        />
      </div>
    </footer>
  );
}
