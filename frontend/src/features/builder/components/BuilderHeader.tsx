interface BuilderHeaderProps {
  hasNodes: boolean;
  onCreateProductPage: () => void;
}

export function BuilderHeader({
  hasNodes,
  onCreateProductPage,
}: BuilderHeaderProps) {
  return (
    <header className="shrink-0 border-b border-gray-200 bg-white">
      <div className="flex items-center justify-between gap-4 px-6 py-3.5">
        <div className="flex items-center gap-3">
          <div
            aria-hidden="true"
            className="flex h-9 w-9 items-center justify-center rounded-md bg-gray-900 text-sm font-bold tracking-wider text-white"
          >
            S
          </div>
          <div className="flex items-center">
            <h1 className="text-base font-semibold tracking-tight text-gray-900">
              Site Builder
            </h1>
            <span className="ml-2 rounded border border-gray-400 px-1.5 py-0.5 text-[10px] font-medium uppercase tracking-wider text-gray-400">
              Editor
            </span>
          </div>
        </div>

        <button
          type="button"
          disabled={!hasNodes}
          aria-disabled={!hasNodes}
          aria-label="Create Product Page"
          onClick={onCreateProductPage}
          className="rounded-md bg-gray-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-gray-400 hover:text-gray-900 focus:outline-none focus:ring-2 focus:ring-gray-400 focus:ring-offset-2 disabled:cursor-not-allowed disabled:bg-gray-400 disabled:hover:bg-gray-400 disabled:hover:text-white"
        >
          Create Product Page
        </button>
      </div>
    </header>
  );
}
