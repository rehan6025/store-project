import type { BuilderState } from "./builder.store";
import type { CanvasNode } from "../types";

export const selectNodes = (state: BuilderState): CanvasNode[] => state.nodes;

export const selectSelectedId = (state: BuilderState): string | null =>
  state.selectedId;

export const selectHasNodes = (state: BuilderState): boolean =>
  state.nodes.length > 0;

export const selectSelectedNode = (state: BuilderState): CanvasNode | null => {
  if (!state.selectedId) return null;
  return state.nodes.find((node) => node.id === state.selectedId) ?? null;
};

export const selectSelectedNodeIndex = (state: BuilderState): number => {
  if (!state.selectedId) return -1;
  return state.nodes.findIndex((node) => node.id === state.selectedId);
};
