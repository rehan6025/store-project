import { EditableText } from "../../components/canvas/EditableText";
import type { LibraryComponentProps } from "../../types";

const SPEC_ROWS = [
  { labelKey: "spec1Label", valueKey: "spec1Value", label: "Specification 1" },
  { labelKey: "spec2Label", valueKey: "spec2Value", label: "Specification 2" },
  { labelKey: "spec3Label", valueKey: "spec3Value", label: "Specification 3" },
  { labelKey: "spec4Label", valueKey: "spec4Value", label: "Specification 4" },
] as const;

const BULLET_KEYS = ["bullet1", "bullet2", "bullet3"] as const;

export function ProductSpecs({ content, onEdit }: LibraryComponentProps) {
  return (
    <section className="border-b border-gray-200 bg-white px-6 py-12 text-gray-900">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8">
          <EditableText
            as="p"
            value={content.eyebrow ?? ""}
            onChange={(val) => onEdit("eyebrow", val)}
            ariaLabel="Product specs eyebrow"
            className="mb-2 inline-block text-xs font-medium tracking-widest text-gray-400 uppercase"
          />
          <EditableText
            as="h2"
            value={content.heading ?? ""}
            onChange={(val) => onEdit("heading", val)}
            ariaLabel="Product specs heading"
            className="block text-2xl font-semibold tracking-tight text-gray-900"
          />
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="divide-y divide-gray-100 rounded-md border border-gray-200 bg-white">
            {SPEC_ROWS.map(({ labelKey, valueKey, label }) => (
              <div
                key={labelKey}
                className="flex items-center justify-between gap-4 px-4 py-3.5 text-sm"
              >
                <EditableText
                  value={content[labelKey] ?? ""}
                  onChange={(val) => onEdit(labelKey, val)}
                  ariaLabel={`${label} name`}
                  className="text-gray-400"
                />
                <EditableText
                  value={content[valueKey] ?? ""}
                  onChange={(val) => onEdit(valueKey, val)}
                  ariaLabel={`${label} value`}
                  className="text-right font-medium text-gray-900"
                />
              </div>
            ))}
          </div>

          <div className="rounded-md border border-gray-200 bg-gray-50/50 p-6">
            <EditableText
              as="h3"
              value={content.highlightsTitle ?? ""}
              onChange={(val) => onEdit("highlightsTitle", val)}
              ariaLabel="Highlights title"
              className="mb-4 block text-xs font-medium tracking-widest text-gray-400 uppercase"
            />
            <ul className="space-y-3 text-sm text-gray-600">
              {BULLET_KEYS.map((key, index) => (
                <li key={key} className="flex items-start gap-2.5">
                  <span
                    aria-hidden="true"
                    className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gray-900"
                  />
                  <EditableText
                    value={content[key] ?? ""}
                    onChange={(val) => onEdit(key, val)}
                    ariaLabel={`Product highlight ${index + 1}`}
                  />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
