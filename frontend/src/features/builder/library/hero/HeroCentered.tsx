import { EditableText } from "../../components/canvas/EditableText";
import type { LibraryComponentProps } from "../../types";

export function HeroCentered({ content, onEdit }: LibraryComponentProps) {
  return (
    <section className="border-b border-gray-200 bg-white px-6 py-16 text-gray-900 sm:py-20">
      <div className="mx-auto max-w-3xl text-center">
        <div className="mb-4 inline-flex items-center rounded border border-gray-200 bg-gray-50 px-3 py-1">
          <EditableText
            value={content.eyebrow ?? ""}
            onChange={(val) => onEdit("eyebrow", val)}
            ariaLabel="Hero eyebrow"
            className="text-xs font-medium tracking-widest text-gray-400 uppercase"
          />
        </div>

        <EditableText
          as="h1"
          value={content.headline ?? ""}
          onChange={(val) => onEdit("headline", val)}
          ariaLabel="Hero headline"
          className="block text-3xl font-semibold tracking-tight text-gray-900 sm:text-5xl"
        />

        <EditableText
          as="p"
          multiline
          value={content.subtitle ?? ""}
          onChange={(val) => onEdit("subtitle", val)}
          ariaLabel="Hero subtitle"
          className="mx-auto mt-5 block max-w-xl text-sm leading-relaxed text-gray-600 sm:text-base"
        />

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <span className="inline-flex items-center rounded-md bg-gray-900 px-5 py-3 text-sm font-medium text-white">
            <EditableText
              value={content.primaryCta ?? ""}
              onChange={(val) => onEdit("primaryCta", val)}
              ariaLabel="Hero primary button"
              className="text-white"
            />
          </span>
          <span className="inline-flex items-center rounded-md border border-gray-400 bg-white px-5 py-3 text-sm font-medium text-gray-900">
            <EditableText
              value={content.secondaryCta ?? ""}
              onChange={(val) => onEdit("secondaryCta", val)}
              ariaLabel="Hero secondary button"
            />
          </span>
        </div>
      </div>
    </section>
  );
}
