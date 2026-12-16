import { create } from "zustand";
import {
  getComponentById,
  getComponentCategory,
  isCategorySingleton,
} from "../library";
import type { BuilderPageMode, CanvasNode } from "../types";
import {
  addOrReplace,
  moveNode,
  removeNode,
  updateNodeText,
} from "../utils/canvas.utils";
import { createNodeId } from "../utils/id";

const DRAFT_STORAGE_KEY = "storeplatform.builder.draft";

interface SavedBuilderDraft {
  siteNodes: CanvasNode[];
  productNodes: CanvasNode[];
  savedAt: string | null;
}

function isCanvasNodeArray(value: unknown): value is CanvasNode[] {
  return (
    Array.isArray(value) &&
    value.every(
      (item) =>
        typeof item === "object" &&
        item !== null &&
        typeof (item as CanvasNode).id === "string" &&
        typeof (item as CanvasNode).componentId === "string" &&
        typeof (item as CanvasNode).content === "object" &&
        (item as CanvasNode).content !== null,
    )
  );
}

function loadDraft(): SavedBuilderDraft {
  try {
    if (typeof window === "undefined") {
      return { siteNodes: [], productNodes: [], savedAt: null };
    }
    const raw = window.localStorage.getItem(DRAFT_STORAGE_KEY);
    if (!raw) {
      return { siteNodes: [], productNodes: [], savedAt: null };
    }
    const parsed: unknown = JSON.parse(raw);
    if (typeof parsed !== "object" || parsed === null) {
      return { siteNodes: [], productNodes: [], savedAt: null };
    }
    const record = parsed as Partial<SavedBuilderDraft>;
    return {
      siteNodes: isCanvasNodeArray(record.siteNodes) ? record.siteNodes : [],
      productNodes: isCanvasNodeArray(record.productNodes)
        ? record.productNodes
        : [],
      savedAt: typeof record.savedAt === "string" ? record.savedAt : null,
    };
  } catch {
    return { siteNodes: [], productNodes: [], savedAt: null };
  }
}

export interface BuilderState {
  activePage: BuilderPageMode;
  siteNodes: CanvasNode[];
  productNodes: CanvasNode[];
  selectedId: string | null;
  lastSavedAt: string | null;
  setActivePage: (page: BuilderPageMode) => void;
  addComponent: (componentId: string) => void;
  updateText: (nodeId: string, key: string, value: string) => void;
  moveUp: (id: string) => void;
  moveDown: (id: string) => void;
  select: (id: string | null) => void;
  remove: (id: string) => void;
  saveDraft: () => { siteNodes: CanvasNode[]; productNodes: CanvasNode[] };
}

function getInitialPageMode(): BuilderPageMode {
  if (typeof window !== "undefined" && window.location.pathname.endsWith("/builder/product")) {
    return "product";
  }
  return "site";
}

const initialDraft = loadDraft();

function updateActiveNodes(
  state: BuilderState,
  updater: (nodes: CanvasNode[]) => CanvasNode[],
): Partial<BuilderState> {
  if (state.activePage === "product") {
    return { productNodes: updater(state.productNodes) };
  }
  return { siteNodes: updater(state.siteNodes) };
}

export const useBuilderStore = create<BuilderState>((set, get) => ({
  activePage: getInitialPageMode(),
  siteNodes: initialDraft.siteNodes,
  productNodes: initialDraft.productNodes,
  selectedId: null,
  lastSavedAt: initialDraft.savedAt,

  setActivePage: (page) =>
    set((state) =>
      state.activePage === page ? state : { activePage: page, selectedId: null },
    ),

  addComponent: (componentId) => {
    const definition = getComponentById(componentId);
    if (!definition) return;

    const newNode: CanvasNode = {
      id: createNodeId(),
      componentId: definition.id,
      content: { ...definition.defaultContent },
    };

    const singleton = isCategorySingleton(definition.category);

    set((state) => ({
      ...updateActiveNodes(state, (nodes) =>
        addOrReplace(nodes, newNode, {
          category: definition.category,
          singleton,
          getCategory: getComponentCategory,
        }),
      ),
      selectedId: newNode.id,
    }));
  },

  updateText: (nodeId, key, value) =>
    set((state) =>
      updateActiveNodes(state, (nodes) => updateNodeText(nodes, nodeId, key, value)),
    ),

  moveUp: (id) =>
    set((state) =>
      updateActiveNodes(state, (nodes) => moveNode(nodes, id, "up")),
    ),

  moveDown: (id) =>
    set((state) =>
      updateActiveNodes(state, (nodes) => moveNode(nodes, id, "down")),
    ),

  select: (id) => set({ selectedId: id }),

  remove: (id) =>
    set((state) => ({
      ...updateActiveNodes(state, (nodes) => removeNode(nodes, id)),
      selectedId: state.selectedId === id ? null : state.selectedId,
    })),

  saveDraft: () => {
    const { siteNodes, productNodes } = get();
    const savedAt = new Date().toISOString();
    try {
      if (typeof window !== "undefined") {
        window.localStorage.setItem(
          DRAFT_STORAGE_KEY,
          JSON.stringify({ siteNodes, productNodes, savedAt }),
        );
      }
    } catch {
      // Ignore storage errors in restricted environments.
    }
    set({ lastSavedAt: savedAt });
    return { siteNodes, productNodes };
  },
}));
