import { BuilderHeader } from "./components/BuilderHeader";
import { BuilderCanvas } from "./components/canvas/BuilderCanvas";
import { BuilderSidebar } from "./components/sidebar/BuilderSidebar";
import { useKeyboardMove } from "./hooks/useKeyboardMove";
import { selectHasNodes, useBuilderStore } from "./store";

export interface BuilderPageProps {
  onCreateProductPage?: () => void;
}

const defaultCreateProductPage = () => {
  // TODO: Wire up product page creation flow in the next step.
};

export function BuilderPage({
  onCreateProductPage = defaultCreateProductPage,
}: BuilderPageProps) {
  const hasNodes = useBuilderStore(selectHasNodes);
  useKeyboardMove();

  return (
    <div className="flex h-screen flex-col bg-white font-sans text-gray-900">
      <BuilderHeader
        hasNodes={hasNodes}
        onCreateProductPage={onCreateProductPage}
      />

      <div className="flex min-h-0 flex-1 overflow-hidden">
        <BuilderSidebar />
        <BuilderCanvas />
      </div>
    </div>
  );
}
