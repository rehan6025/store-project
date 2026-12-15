import type { BuilderPageMode } from "../types";

interface BuilderHeaderProps {
  activePage: BuilderPageMode;
  hasSiteNodes: boolean;
  onCreateProductPage: () => void;
  onBackToMainSite: () => void;
  onSaveAndExit: () => void;
}

export function BuilderHeader({
  activePage,
  hasSiteNodes,
  onCreateProductPage,
  onBackToMainSite,
  onSaveAndExit,
}: BuilderHeaderProps) {
  const isProductMode = activePage === "product";

  return (
    <header className="shrink-0 border-b border-gray-200 bg-white">
      <div className="flex flex-wrap items-center justify-between gap-4 px-6 py-3.5">
        <div className="flex items-center gap-3">
          <div
            aria-hidden="true"
            className="flex h-9 w-9 items-center justify-center rounded-md bg-gray-900 text-sm font-bold tracking-wider text-white"
          >
            S
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="text-base font-semibold tracking-tight text-gray-900">
              {isProductMode ? "Product Page Builder" : "Site Builder"}
            </h1>
            <span className="rounded border border-gray-400 px-1.5 py-0.5 text-[10px] font-medium uppercase tracking-wider text-gray-400">
              {isProductMode ? "Product Page" : "Main Site"}
            </span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {isProductMode ? (
            <>
              <button
                type="button"
                aria-label="Back to Main Site"
                onClick={onBackToMainSite}
                className="rounded-md border border-gray-400 bg-white px-4 py-2 text-sm font-medium text-gray-900 transition hover:border-gray-900 hover:bg-gray-900 hover:text-white focus:outline-none focus:ring-2 focus:ring-gray-400 focus:ring-offset-2"
              >
                ← Back to Main Site
              </button>
              <button
                type="button"
                aria-label="Save and Exit"
                onClick={onSaveAndExit}
                className="rounded-md bg-gray-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-gray-400 hover:text-gray-900 focus:outline-none focus:ring-2 focus:ring-gray-400 focus:ring-offset-2"
              >
                Save &amp; Exit
              </button>
            </>
          ) : (
            <button
              type="button"
              disabled={!hasSiteNodes}
              aria-disabled={!hasSiteNodes}
              aria-label="Create Product Page"
              onClick={onCreateProductPage}
              className="rounded-md bg-gray-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-gray-400 hover:text-gray-900 focus:outline-none focus:ring-2 focus:ring-gray-400 focus:ring-offset-2 disabled:cursor-not-allowed disabled:bg-gray-400 disabled:hover:bg-gray-400 disabled:hover:text-white"
            >
              Create Product Page
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
