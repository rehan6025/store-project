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
  addComponent: (componentId: string, page?: BuilderPageMode) => void;
  updateText: (
    nodeId: string,
    key: string,
    value: string,
    page?: BuilderPageMode,
  ) => void;
  moveUp: (id: string, page?: BuilderPageMode) => void;
  moveDown: (id: string, page?: BuilderPageMode) => void;
  select: (id: string | null) => void;
  remove: (id: string, page?: BuilderPageMode) => void;
  saveDraft: () => { siteNodes: CanvasNode[]; productNodes: CanvasNode[] };
}

const initialDraft = loadDraft();

function updateTargetNodes(
  state: BuilderState,
  page: BuilderPageMode | undefined,
  updater: (nodes: CanvasNode[]) => CanvasNode[],
): Partial<BuilderState> {
  const targetPage = page ?? state.activePage;
  if (targetPage === "product") {
    return { productNodes: updater(state.productNodes) };
  }
  return { siteNodes: updater(state.siteNodes) };
}

export const useBuilderStore = create<BuilderState>((set, get) => ({
  activePage: "site",
  siteNodes: initialDraft.siteNodes,
  productNodes: initialDraft.productNodes,
  selectedId: null,
  lastSavedAt: initialDraft.savedAt,

  setActivePage: (page) =>
    set((state) =>
      state.activePage === page ? state : { activePage: page, selectedId: null },
    ),

  addComponent: (componentId, page) => {
    const definition = getComponentById(componentId);
    if (!definition) return;

    const newNode: CanvasNode = {
      id: createNodeId(),
      componentId: definition.id,
      content: { ...definition.defaultContent },
    };

    const singleton = isCategorySingleton(definition.category);

    set((state) => ({
      ...updateTargetNodes(state, page, (nodes) =>
        addOrReplace(nodes, newNode, {
          category: definition.category,
          singleton,
          getCategory: getComponentCategory,
        }),
      ),
      selectedId: newNode.id,
    }));
  },

  updateText: (nodeId, key, value, page) =>
    set((state) =>
      updateTargetNodes(state, page, (nodes) =>
        updateNodeText(nodes, nodeId, key, value),
      ),
    ),

  moveUp: (id, page) =>
    set((state) =>
      updateTargetNodes(state, page, (nodes) => moveNode(nodes, id, "up")),
    ),

  moveDown: (id, page) =>
    set((state) =>
      updateTargetNodes(state, page, (nodes) => moveNode(nodes, id, "down")),
    ),

  select: (id) => set({ selectedId: id }),

  remove: (id, page) =>
    set((state) => ({
      ...updateTargetNodes(state, page, (nodes) => removeNode(nodes, id)),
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
