import {
  getNodesForPage,
  selectSelectedId,
  useBuilderStore,
} from "../../store";
import type { BuilderPageMode } from "../../types";
import { CanvasItem } from "./CanvasItem";

interface BuilderCanvasProps {
  activePage: BuilderPageMode;
}

export function BuilderCanvas({ activePage }: BuilderCanvasProps) {
  const nodes = useBuilderStore((state) => getNodesForPage(state, activePage));
  const selectedId = useBuilderStore(selectSelectedId);
  const select = useBuilderStore((state) => state.select);
  const moveUp = useBuilderStore((state) => state.moveUp);
  const moveDown = useBuilderStore((state) => state.moveDown);
  const remove = useBuilderStore((state) => state.remove);
  const updateText = useBuilderStore((state) => state.updateText);

  const isProductPage = activePage === "product";

  return (
    <main
      aria-label={
        isProductPage ? "Product page preview canvas" : "Website preview canvas"
      }
      onClick={() => select(null)}
      className="flex-1 overflow-y-auto bg-gray-100/70 p-6 md:p-10"
    >
      {nodes.length === 0 ? (
        <div className="mx-auto flex min-h-[420px] max-w-3xl flex-col items-center justify-center rounded-md border-2 border-dashed border-gray-400 bg-white px-6 py-16 text-center">
          <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-md border border-gray-400 text-gray-900">
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              className="h-5 w-5"
            >
              <rect x="3" y="4" width="18" height="16" rx="2" />
              <path d="M9 4v16" />
              <path d="M13 9h4M13 13h4" strokeLinecap="round" />
            </svg>
          </div>
          <p className="mb-2 text-xs font-medium uppercase tracking-widest text-gray-400">
            {isProductPage ? "No Product Sections Yet" : "No Sections Yet"}
          </p>
          <h2 className="text-xl font-semibold tracking-tight text-gray-900">
            {isProductPage
              ? "Start designing your product page"
              : "Start building your website"}
          </h2>
          <p className="mt-2 max-w-sm text-sm text-gray-400">
            {isProductPage
              ? "Pick a product component from the sidebar on the left to assemble your product page."
              : "Pick a component from the sidebar on the left to add it to your page."}
          </p>
        </div>
      ) : (
        <div
          onClick={(event) => event.stopPropagation()}
          className="mx-auto w-full max-w-5xl rounded-md border border-gray-200 bg-white shadow-sm"
        >
          {nodes.map((node, index) => (
            <CanvasItem
              key={node.id}
              node={node}
              isSelected={node.id === selectedId}
              canMoveUp={index > 0}
              canMoveDown={index < nodes.length - 1}
              onSelect={select}
              onMoveUp={(id) => moveUp(id, activePage)}
              onMoveDown={(id) => moveDown(id, activePage)}
              onRemove={(id) => remove(id, activePage)}
              onUpdateText={(nodeId, key, value) =>
                updateText(nodeId, key, value, activePage)
              }
            />
          ))}
        </div>
      )}
    </main>
  );
}
