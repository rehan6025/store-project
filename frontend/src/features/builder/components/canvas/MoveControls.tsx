interface MoveControlsProps {
  label: string;
  canMoveUp: boolean;
  canMoveDown: boolean;
  onMoveUp: () => void;
  onMoveDown: () => void;
  onRemove: () => void;
}

export function MoveControls({
  label,
  canMoveUp,
  canMoveDown,
  onMoveUp,
  onMoveDown,
  onRemove,
}: MoveControlsProps) {
  return (
    <div
      role="toolbar"
      aria-label={`${label} controls`}
      onClick={(event) => event.stopPropagation()}
      className="absolute right-2 top-2 z-20 flex items-center gap-1 rounded-md border border-gray-400 bg-white p-1 shadow-md"
    >
      <span className="px-2 text-[11px] font-medium text-gray-600">{label}</span>

      <button
        type="button"
        aria-label="Move component up"
        disabled={!canMoveUp}
        onClick={onMoveUp}
        className="flex h-7 w-7 items-center justify-center rounded border border-gray-200 bg-white text-gray-900 transition hover:border-gray-900 hover:bg-gray-900 hover:text-white focus:outline-none focus:ring-2 focus:ring-gray-400 disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:border-gray-200 disabled:hover:bg-white disabled:hover:text-gray-900"
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 20 20"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          className="h-3.5 w-3.5"
        >
          <path d="M10 15V5M5 10l5-5 5 5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      <button
        type="button"
        aria-label="Move component down"
        disabled={!canMoveDown}
        onClick={onMoveDown}
        className="flex h-7 w-7 items-center justify-center rounded border border-gray-200 bg-white text-gray-900 transition hover:border-gray-900 hover:bg-gray-900 hover:text-white focus:outline-none focus:ring-2 focus:ring-gray-400 disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:border-gray-200 disabled:hover:bg-white disabled:hover:text-gray-900"
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 20 20"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          className="h-3.5 w-3.5"
        >
          <path d="M10 5v10M5 10l5 5 5-5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      <button
        type="button"
        aria-label="Remove component"
        onClick={onRemove}
        className="flex h-7 w-7 items-center justify-center rounded border border-gray-200 bg-white text-red-500 transition hover:border-red-500 hover:bg-red-50 focus:outline-none focus:ring-2 focus:ring-gray-400"
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 20 20"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          className="h-3.5 w-3.5"
        >
          <path
            d="M6 6l8 8M14 6l-8 8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>
    </div>
  );
}
