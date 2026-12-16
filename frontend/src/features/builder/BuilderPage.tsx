import { useEffect } from "react";
import { useInRouterContext, useNavigate } from "react-router";
import { BuilderHeader } from "./components/BuilderHeader";
import { BuilderCanvas } from "./components/canvas/BuilderCanvas";
import { BuilderSidebar } from "./components/sidebar/BuilderSidebar";
import { useKeyboardMove } from "./hooks/useKeyboardMove";
import {
  selectActivePage,
  selectHasSiteNodes,
  useBuilderStore,
} from "./store";
import type { CanvasNode } from "./types";

export interface BuilderPageProps {
  onCreateProductPage?: () => void;
  onSaveAndExit?: (design: {
    siteNodes: CanvasNode[];
    productNodes: CanvasNode[];
  }) => void;
}

interface BuilderShellProps extends BuilderPageProps {
  onNavigate?: (to: string) => void;
}

function BuilderShell({
  onCreateProductPage,
  onSaveAndExit,
  onNavigate,
}: BuilderShellProps) {
  const activePage = useBuilderStore(selectActivePage);
  const hasSiteNodes = useBuilderStore(selectHasSiteNodes);
  const setActivePage = useBuilderStore((state) => state.setActivePage);
  const saveDraft = useBuilderStore((state) => state.saveDraft);

  useKeyboardMove();

  useEffect(() => {
    function handlePopState() {
      const nextPage = window.location.pathname.endsWith("/builder/product")
        ? "product"
        : "site";
      setActivePage(nextPage);
    }

    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, [setActivePage]);

  function handleCreateProductPage() {
    setActivePage("product");
    onNavigate?.("/builder/product");
    onCreateProductPage?.();
  }

  function handleBackToMainSite() {
    setActivePage("site");
    onNavigate?.("/builder");
  }

  function handleSaveAndExit() {
    const draft = saveDraft();
    onSaveAndExit?.(draft);
    onNavigate?.("/dashboard");
  }

  return (
    <div className="flex h-screen flex-col bg-white font-sans text-gray-900">
      <BuilderHeader
        activePage={activePage}
        hasSiteNodes={hasSiteNodes}
        onCreateProductPage={handleCreateProductPage}
        onBackToMainSite={handleBackToMainSite}
        onSaveAndExit={handleSaveAndExit}
      />

      <div className="flex min-h-0 flex-1 overflow-hidden">
        <BuilderSidebar />
        <BuilderCanvas />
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
