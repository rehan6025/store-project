import { useInRouterContext, useNavigate } from "react-router";
import { ROUTES } from "@/app/routes/paths";
import { BuilderHeader } from "./components/BuilderHeader";
import { BuilderCanvas } from "./components/canvas/BuilderCanvas";
import { BuilderSidebar } from "./components/sidebar/BuilderSidebar";
import { useKeyboardMove } from "./hooks/useKeyboardMove";
import { selectActivePage, selectActiveStore, selectHasSiteNodes, useBuilderStore } from "./store";
import type { BuilderPageMode, CanvasNode } from "./types";

export interface BuilderPageProps {
  mode?: BuilderPageMode;
  onCreateProductPage?: () => void;
  onSaveAndExit?: (design: { siteNodes: CanvasNode[]; productNodes: CanvasNode[] }) => void;
}

interface BuilderShellProps extends BuilderPageProps {
  onNavigate?: (to: string) => void;
}

function BuilderShell({ mode, onCreateProductPage, onSaveAndExit, onNavigate }: BuilderShellProps) {
  const storeActivePage = useBuilderStore(selectActivePage);
  const activeStore = useBuilderStore(selectActiveStore);
  const activePage = mode ?? storeActivePage;
  const hasSiteNodes = useBuilderStore(selectHasSiteNodes);
  const setActivePage = useBuilderStore((state) => state.setActivePage);
  const select = useBuilderStore((state) => state.select);
  const saveDraft = useBuilderStore((state) => state.saveDraft);

  useKeyboardMove(activePage);

  function handleCreateProductPage() {
    select(null);
    if (!mode) {
      setActivePage("product");
    }
    onNavigate?.(ROUTES.BUILDER_PRODUCT);
    onCreateProductPage?.();
  }

  function handleBackToMainSite() {
    select(null);
    if (!mode) {
      setActivePage("site");
    }
    onNavigate?.(ROUTES.BUILDER);
  }

  function handleSaveAndExit() {
    const draft = saveDraft();
    select(null);
    setActivePage("site");
    onSaveAndExit?.(draft);
    onNavigate?.(ROUTES.DASHBOARD);
  }

  return (
    <div className="flex h-screen flex-col bg-white font-sans text-gray-900">
      <BuilderHeader
        activePage={activePage}
        activeStoreName={activeStore?.name}
        activeStoreSlug={activeStore?.slug}
        hasSiteNodes={hasSiteNodes}
        onCreateProductPage={handleCreateProductPage}
        onBackToMainSite={handleBackToMainSite}
        onSaveAndExit={handleSaveAndExit}
      />

      <div className="flex min-h-0 flex-1 overflow-hidden">
        <BuilderSidebar activePage={activePage} />
        <BuilderCanvas activePage={activePage} />
      </div>
    </div>
  );
}

function BuilderShellWithRouter(props: BuilderPageProps) {
  const navigate = useNavigate();

  return (
    <BuilderShell
      {...props}
      onNavigate={(to) => {
        void navigate(to);
      }}
    />
  );
}

export function BuilderPage(props: BuilderPageProps) {
  const inRouter = useInRouterContext();

  if (inRouter) {
    return <BuilderShellWithRouter {...props} />;
  }

  return <BuilderShell {...props} />;
}
