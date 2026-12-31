import type { ActiveStoreMeta, BuilderState } from "./builder.store";
import type { BuilderPageMode, CanvasNode } from "../types";

export const selectActiveStore = (state: BuilderState): ActiveStoreMeta | null => state.activeStore;

export const selectActivePage = (state: BuilderState): BuilderPageMode => state.activePage;

export const getNodesForPage = (state: BuilderState, page?: BuilderPageMode): CanvasNode[] =>
  (page ?? state.activePage) === "product" ? state.productNodes : state.siteNodes;

export const selectNodes = (state: BuilderState): CanvasNode[] => getNodesForPage(state);

export const selectSelectedId = (state: BuilderState): string | null => state.selectedId;

export const selectHasNodes = (state: BuilderState): boolean => selectNodes(state).length > 0;

export const selectHasSiteNodes = (state: BuilderState): boolean => state.siteNodes.length > 0;

export const selectHasProductNodes = (state: BuilderState): boolean =>
  state.productNodes.length > 0;

export const selectLastSavedAt = (state: BuilderState): string | null => state.lastSavedAt;

export const selectIsLoadingDraft = (state: BuilderState): boolean => state.isLoadingDraft;

export const selectIsSavingDraft = (state: BuilderState): boolean => state.isSavingDraft;

export const selectDraftError = (state: BuilderState): string | null => state.draftError;

export const selectSelectedNode = (state: BuilderState): CanvasNode | null => {
  if (!state.selectedId) return null;
  return selectNodes(state).find((node) => node.id === state.selectedId) ?? null;
};

export const selectSelectedNodeIndex = (state: BuilderState): number => {
  if (!state.selectedId) return -1;
  return selectNodes(state).findIndex((node) => node.id === state.selectedId);
};
