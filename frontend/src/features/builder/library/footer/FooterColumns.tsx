import { EditableText } from "../../components/canvas/EditableText";
import type { LibraryComponentProps } from "../../types";

const COLUMN_DEFS = [
  { titleKey: "col1Title", linkKeys: ["col1Link1", "col1Link2", "col1Link3"], label: "Column 1" },
  { titleKey: "col2Title", linkKeys: ["col2Link1", "col2Link2", "col2Link3"], label: "Column 2" },
  { titleKey: "col3Title", linkKeys: ["col3Link1", "col3Link2", "col3Link3"], label: "Column 3" },
] as const;

export function FooterColumns({ content, onEdit }: LibraryComponentProps) {
  return (
    <footer className="border-t border-gray-200 bg-white px-6 py-12 text-gray-900">
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <EditableText
              value={content.brand ?? ""}
              onChange={(val) => onEdit("brand", val)}
              ariaLabel="Footer columns brand"
              className="text-base font-semibold tracking-tight text-gray-900"
            />
            <EditableText
              as="p"
              multiline
              value={content.description ?? ""}
              onChange={(val) => onEdit("description", val)}
              ariaLabel="Footer columns description"
              className="mt-2 block text-xs leading-relaxed text-gray-400"
            />
          </div>

          {COLUMN_DEFS.map(({ titleKey, linkKeys, label }) => (
            <div key={titleKey}>
              <EditableText
                as="h3"
                value={content[titleKey] ?? ""}
                onChange={(val) => onEdit(titleKey, val)}
                ariaLabel={`${label} heading`}
                className="mb-3 block text-xs font-medium tracking-widest text-gray-400 uppercase"
              />
              <ul className="space-y-2 text-sm text-gray-600">
                {linkKeys.map((linkKey, index) => (
                  <li key={linkKey}>
                    <EditableText
                      value={content[linkKey] ?? ""}
                      onChange={(val) => onEdit(linkKey, val)}
                      ariaLabel={`${label} link ${index + 1}`}
                      className="hover:text-gray-900"
                    />
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-10 border-t border-gray-100 pt-6 text-xs text-gray-400">
          <EditableText
            value={content.copyright ?? ""}
            onChange={(val) => onEdit("copyright", val)}
            ariaLabel="Footer columns copyright"
          />
        </div>
      </div>
    </footer>
  );
}
