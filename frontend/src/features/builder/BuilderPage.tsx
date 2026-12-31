import { useEffect } from "react";
import { useInRouterContext, useNavigate } from "react-router";
import { ROUTES } from "@/app/routes/paths";
import { BuilderHeader } from "./components/BuilderHeader";
import { BuilderCanvas } from "./components/canvas/BuilderCanvas";
import { BuilderSidebar } from "./components/sidebar/BuilderSidebar";
import { useKeyboardMove } from "./hooks/useKeyboardMove";
import {
  selectActivePage,
  selectActiveStore,
  selectDraftError,
  selectHasSiteNodes,
  selectIsLoadingDraft,
  selectIsSavingDraft,
  useBuilderStore,
} from "./store";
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
  const isLoadingDraft = useBuilderStore(selectIsLoadingDraft);
  const isSavingDraft = useBuilderStore(selectIsSavingDraft);
  const draftError = useBuilderStore(selectDraftError);
  const setActivePage = useBuilderStore((state) => state.setActivePage);
  const select = useBuilderStore((state) => state.select);
  const loadActiveStoreDraft = useBuilderStore((state) => state.loadActiveStoreDraft);
  const saveDraft = useBuilderStore((state) => state.saveDraft);
  const syncDraftToBackend = useBuilderStore((state) => state.syncDraftToBackend);
  const clearDraftError = useBuilderStore((state) => state.clearDraftError);

  useKeyboardMove(activePage);

  useEffect(() => {
    void loadActiveStoreDraft();
  }, [activeStore?.id, loadActiveStoreDraft]);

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

  async function handleSaveAndExit() {
    const draft = saveDraft();
    const synced = await syncDraftToBackend();
    if (!synced) return;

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
        isSaving={isSavingDraft}
        onCreateProductPage={handleCreateProductPage}
        onBackToMainSite={handleBackToMainSite}
        onSaveAndExit={() => void handleSaveAndExit()}
      />

      {isLoadingDraft && (
        <div className="shrink-0 border-b border-gray-200 bg-gray-50 px-6 py-2 text-xs text-gray-600">
          Loading saved draft from server...
        </div>
      )}

      {draftError && (
        <div
          role="alert"
          className="flex shrink-0 items-center justify-between gap-4 border-b border-red-200 bg-red-50 px-6 py-2 text-xs text-red-700"
        >
          <span>{draftError}</span>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => void loadActiveStoreDraft()}
              className="font-medium underline underline-offset-2"
            >
              Retry
            </button>
            <button
              type="button"
              onClick={clearDraftError}
              className="text-red-500 hover:text-red-700"
              aria-label="Dismiss error"
            >
              ✕
            </button>
          </div>
        </div>
      )}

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
