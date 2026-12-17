import type { LibraryComponent } from "../../types";

interface LibraryItemProps {
  component: LibraryComponent;
  isSingleton: boolean;
  onSelect: (componentId: string) => void;
}

function ComponentThumbnail({ componentId }: { componentId: string }) {
  switch (componentId) {
    case "navbar-simple":
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 88 40"
          fill="none"
          className="h-9 w-full text-gray-400"
        >
          <rect x="2" y="8" width="84" height="24" rx="3" stroke="currentColor" strokeWidth="1.2" />
          <rect x="8" y="16" width="14" height="8" rx="1.5" className="fill-gray-900" />
          <rect x="34" y="18" width="10" height="4" rx="1" className="fill-gray-300" />
          <rect x="47" y="18" width="10" height="4" rx="1" className="fill-gray-300" />
          <rect x="65" y="15" width="15" height="10" rx="2" className="fill-gray-900" />
        </svg>
      );
    case "navbar-centered":
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 88 40"
          fill="none"
          className="h-9 w-full text-gray-400"
        >
          <rect x="2" y="6" width="84" height="28" rx="3" stroke="currentColor" strokeWidth="1.2" />
          <line x1="2" y1="14" x2="86" y2="14" stroke="currentColor" strokeWidth="1" />
          <rect x="8" y="21" width="12" height="4" rx="1" className="fill-gray-300" />
          <rect x="35" y="19" width="18" height="8" rx="1.5" className="fill-gray-900" />
          <rect x="68" y="21" width="12" height="4" rx="1" className="fill-gray-300" />
        </svg>
      );
    case "hero-centered":
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 88 40"
          fill="none"
          className="h-9 w-full text-gray-400"
        >
          <rect x="2" y="4" width="84" height="32" rx="3" stroke="currentColor" strokeWidth="1.2" />
          <rect x="30" y="9" width="28" height="3" rx="1" className="fill-gray-300" />
          <rect x="20" y="15" width="48" height="6" rx="1.5" className="fill-gray-900" />
          <rect x="26" y="24" width="16" height="6" rx="1.5" className="fill-gray-900" />
          <rect
            x="46"
            y="24"
            width="16"
            height="6"
            rx="1.5"
            stroke="currentColor"
            strokeWidth="1.2"
          />
        </svg>
      );
    case "hero-split":
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 88 40"
          fill="none"
          className="h-9 w-full text-gray-400"
        >
          <rect x="2" y="4" width="84" height="32" rx="3" stroke="currentColor" strokeWidth="1.2" />
          <rect x="8" y="11" width="30" height="5" rx="1.5" className="fill-gray-900" />
          <rect x="8" y="19" width="24" height="3" rx="1" className="fill-gray-300" />
          <rect x="8" y="25" width="16" height="5" rx="1.5" className="fill-gray-900" />
          <rect
            x="48"
            y="9"
            width="32"
            height="22"
            rx="2"
            className="fill-gray-100"
            stroke="currentColor"
            strokeWidth="1"
          />
        </svg>
      );
    case "product-grid":
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 88 40"
          fill="none"
          className="h-9 w-full text-gray-400"
        >
          <rect x="2" y="4" width="84" height="32" rx="3" stroke="currentColor" strokeWidth="1.2" />
          <rect
            x="8"
            y="10"
            width="20"
            height="20"
            rx="2"
            className="fill-gray-100"
            stroke="currentColor"
            strokeWidth="1"
          />
          <rect
            x="34"
            y="10"
            width="20"
            height="20"
            rx="2"
            className="fill-gray-100"
            stroke="currentColor"
            strokeWidth="1"
          />
          <rect
            x="60"
            y="10"
            width="20"
            height="20"
            rx="2"
            className="fill-gray-100"
            stroke="currentColor"
            strokeWidth="1"
          />
        </svg>
      );
    case "product-featured":
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 88 40"
          fill="none"
          className="h-9 w-full text-gray-400"
        >
          <rect x="2" y="4" width="84" height="32" rx="3" stroke="currentColor" strokeWidth="1.2" />
          <rect
            x="8"
            y="9"
            width="24"
            height="22"
            rx="2"
            className="fill-gray-100"
            stroke="currentColor"
            strokeWidth="1"
          />
          <rect x="38" y="11" width="34" height="5" rx="1.5" className="fill-gray-900" />
          <rect x="38" y="19" width="22" height="3" rx="1" className="fill-gray-300" />
          <rect x="38" y="25" width="18" height="6" rx="1.5" className="fill-gray-900" />
        </svg>
      );
    case "product-hero-split":
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 88 40"
          fill="none"
          className="h-9 w-full text-gray-400"
        >
          <rect x="2" y="4" width="84" height="32" rx="3" stroke="currentColor" strokeWidth="1.2" />
          <rect
            x="8"
            y="8"
            width="28"
            height="17"
            rx="2"
            className="fill-gray-100"
            stroke="currentColor"
            strokeWidth="1"
          />
          <rect x="8" y="27" width="8" height="5" rx="1" className="fill-gray-200" />
          <rect x="18" y="27" width="8" height="5" rx="1" className="fill-gray-200" />
          <rect x="28" y="27" width="8" height="5" rx="1" className="fill-gray-200" />
          <rect x="42" y="9" width="36" height="5" rx="1.5" className="fill-gray-900" />
          <rect x="42" y="17" width="18" height="4" rx="1" className="fill-gray-300" />
          <rect x="42" y="25" width="30" height="7" rx="1.5" className="fill-gray-900" />
        </svg>
      );
    case "product-gallery-stack":
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 88 40"
          fill="none"
          className="h-9 w-full text-gray-400"
        >
          <rect x="2" y="4" width="84" height="32" rx="3" stroke="currentColor" strokeWidth="1.2" />
          <rect
            x="8"
            y="8"
            width="46"
            height="14"
            rx="2"
            className="fill-gray-100"
            stroke="currentColor"
            strokeWidth="1"
          />
          <rect
            x="58"
            y="8"
            width="22"
            height="14"
            rx="2"
            className="fill-gray-100"
            stroke="currentColor"
            strokeWidth="1"
          />
          <rect x="8" y="25" width="42" height="6" rx="1.5" className="fill-gray-900" />
          <rect x="60" y="25" width="20" height="6" rx="1.5" className="fill-gray-900" />
        </svg>
      );
    case "product-specs":
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 88 40"
          fill="none"
          className="h-9 w-full text-gray-400"
        >
          <rect x="2" y="4" width="84" height="32" rx="3" stroke="currentColor" strokeWidth="1.2" />
          <rect x="8" y="9" width="34" height="22" rx="2" stroke="currentColor" strokeWidth="1" />
          <line x1="8" y1="16" x2="42" y2="16" stroke="currentColor" strokeWidth="1" />
          <line x1="8" y1="23" x2="42" y2="23" stroke="currentColor" strokeWidth="1" />
          <rect
            x="48"
            y="9"
            width="32"
            height="22"
            rx="2"
            className="fill-gray-100"
            stroke="currentColor"
            strokeWidth="1"
          />
          <rect x="53" y="14" width="20" height="3" rx="1" className="fill-gray-400" />
          <rect x="53" y="20" width="22" height="3" rx="1" className="fill-gray-400" />
        </svg>
      );
    case "product-story":
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 88 40"
          fill="none"
          className="h-9 w-full text-gray-400"
        >
          <rect x="2" y="4" width="84" height="32" rx="3" stroke="currentColor" strokeWidth="1.2" />
          <rect x="8" y="10" width="34" height="4" rx="1" className="fill-gray-900" />
          <rect x="8" y="17" width="30" height="3" rx="1" className="fill-gray-300" />
          <rect x="8" y="24" width="15" height="7" rx="1.5" stroke="currentColor" strokeWidth="1" />
          <rect
            x="26"
            y="24"
            width="15"
            height="7"
            rx="1.5"
            stroke="currentColor"
            strokeWidth="1"
          />
          <rect
            x="48"
            y="9"
            width="32"
            height="22"
            rx="2"
            className="fill-gray-100"
            stroke="currentColor"
            strokeWidth="1"
          />
        </svg>
      );
    case "product-reviews":
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 88 40"
          fill="none"
          className="h-9 w-full text-gray-400"
        >
          <rect x="2" y="4" width="84" height="32" rx="3" stroke="currentColor" strokeWidth="1.2" />
          <rect x="8" y="12" width="21" height="18" rx="2" stroke="currentColor" strokeWidth="1" />
          <rect
            x="33.5"
            y="12"
            width="21"
            height="18"
            rx="2"
            stroke="currentColor"
            strokeWidth="1"
          />
          <rect x="59" y="12" width="21" height="18" rx="2" stroke="currentColor" strokeWidth="1" />
          <rect x="11" y="15" width="12" height="2.5" rx="1" className="fill-gray-900" />
          <rect x="36.5" y="15" width="12" height="2.5" rx="1" className="fill-gray-900" />
          <rect x="62" y="15" width="12" height="2.5" rx="1" className="fill-gray-900" />
        </svg>
      );
    case "product-related":
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 88 40"
          fill="none"
          className="h-9 w-full text-gray-400"
        >
          <rect x="2" y="4" width="84" height="32" rx="3" stroke="currentColor" strokeWidth="1.2" />
          <rect
            x="8"
            y="11"
            width="20"
            height="19"
            rx="2"
            className="fill-gray-50"
            stroke="currentColor"
            strokeWidth="1"
          />
          <rect
            x="34"
            y="11"
            width="20"
            height="19"
            rx="2"
            className="fill-gray-50"
            stroke="currentColor"
            strokeWidth="1"
          />
          <rect
            x="60"
            y="11"
            width="20"
            height="19"
            rx="2"
            className="fill-gray-50"
            stroke="currentColor"
            strokeWidth="1"
          />
          <rect x="11" y="24" width="10" height="3" rx="1" className="fill-gray-900" />
          <rect x="37" y="24" width="10" height="3" rx="1" className="fill-gray-900" />
          <rect x="63" y="24" width="10" height="3" rx="1" className="fill-gray-900" />
        </svg>
      );
    case "footer-columns":
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 88 40"
          fill="none"
          className="h-9 w-full text-gray-400"
        >
          <rect x="2" y="6" width="84" height="28" rx="3" stroke="currentColor" strokeWidth="1.2" />
          <rect x="8" y="12" width="14" height="12" rx="1" className="fill-gray-200" />
          <rect x="28" y="12" width="12" height="12" rx="1" className="fill-gray-200" />
          <rect x="48" y="12" width="12" height="12" rx="1" className="fill-gray-200" />
          <rect x="68" y="12" width="12" height="12" rx="1" className="fill-gray-200" />
        </svg>
      );
    default:
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 88 40"
          fill="none"
          className="h-9 w-full text-gray-400"
        >
          <rect
            x="2"
            y="10"
            width="84"
            height="20"
            rx="3"
            stroke="currentColor"
            strokeWidth="1.2"
          />
          <rect x="8" y="17" width="16" height="6" rx="1.5" className="fill-gray-900" />
          <rect x="34" y="18" width="20" height="4" rx="1" className="fill-gray-300" />
          <rect x="64" y="18" width="16" height="4" rx="1" className="fill-gray-300" />
        </svg>
      );
  }
}

export function LibraryItem({ component, isSingleton, onSelect }: LibraryItemProps) {
  const actionLabel = isSingleton ? "Replace" : "Add";

  return (
    <button
      type="button"
      onClick={() => onSelect(component.id)}
      aria-label={`${actionLabel} ${component.name}`}
      className="group w-full rounded-md border border-gray-200 bg-white p-2.5 text-left transition hover:border-gray-900 focus:ring-2 focus:ring-gray-400 focus:ring-offset-1 focus:outline-none"
    >
      <div className="mb-2 rounded border border-gray-100 bg-gray-50/70 p-1.5">
        <ComponentThumbnail componentId={component.id} />
      </div>

      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-medium text-gray-900">{component.name}</span>
        <span className="text-[11px] font-medium text-gray-400 transition-colors group-hover:text-gray-900">
          {isSingleton ? "Set" : "+ Add"}
        </span>
      </div>
    </button>
  );
}
