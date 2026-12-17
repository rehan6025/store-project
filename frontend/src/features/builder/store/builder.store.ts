import { create } from "zustand";
import { getComponentById, getComponentCategory, isCategorySingleton } from "../library";
import type { BuilderPageMode, CanvasNode } from "../types";
import { addOrReplace, moveNode, removeNode, updateNodeText } from "../utils/canvas.utils";
import { createNodeId } from "../utils/id";

const DRAFTS_STORAGE_KEY = "storeplatform.builder.drafts";
const DEFAULT_STORE_KEY = "default";

export interface ActiveStoreMeta {
  id: string;
  name: string;
  slug: string;
}

interface SavedBuilderDraft {
  siteNodes: CanvasNode[];
  productNodes: CanvasNode[];
  savedAt: string | null;
}

type DraftsMap = Record<string, SavedBuilderDraft>;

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

function parseDraft(value: unknown): SavedBuilderDraft | null {
  if (typeof value !== "object" || value === null) return null;
  const record = value as Partial<SavedBuilderDraft>;
  return {
    siteNodes: isCanvasNodeArray(record.siteNodes) ? record.siteNodes : [],
    productNodes: isCanvasNodeArray(record.productNodes) ? record.productNodes : [],
    savedAt: typeof record.savedAt === "string" ? record.savedAt : null,
  };
}

function loadDrafts(): DraftsMap {
  try {
    if (typeof window === "undefined") return {};
    const raw = window.localStorage.getItem(DRAFTS_STORAGE_KEY);
    if (!raw) return {};
    const parsed: unknown = JSON.parse(raw);
    if (typeof parsed !== "object" || parsed === null) return {};

    const result: DraftsMap = {};
    for (const [storeId, draftValue] of Object.entries(parsed)) {
      const draft = parseDraft(draftValue);
      if (draft) {
        result[storeId] = draft;
      }
    }
    return result;
  } catch {
    return {};
  }
}

function persistDrafts(drafts: DraftsMap): void {
  try {
    if (typeof window !== "undefined") {
      window.localStorage.setItem(DRAFTS_STORAGE_KEY, JSON.stringify(drafts));
    }
  } catch {
    // Ignore storage errors in restricted environments.
  }
}

export interface BuilderState {
  activeStore: ActiveStoreMeta | null;
  activePage: BuilderPageMode;
  siteNodes: CanvasNode[];
  productNodes: CanvasNode[];
  draftsByStore: DraftsMap;
  selectedId: string | null;
  lastSavedAt: string | null;
  setActiveStore: (store: ActiveStoreMeta | null) => void;
  setActivePage: (page: BuilderPageMode) => void;
  addComponent: (componentId: string, page?: BuilderPageMode) => void;
  updateText: (nodeId: string, key: string, value: string, page?: BuilderPageMode) => void;
  moveUp: (id: string, page?: BuilderPageMode) => void;
  moveDown: (id: string, page?: BuilderPageMode) => void;
  select: (id: string | null) => void;
  remove: (id: string, page?: BuilderPageMode) => void;
  saveDraft: () => { siteNodes: CanvasNode[]; productNodes: CanvasNode[] };
}

const initialDrafts = loadDrafts();
const initialDefaultDraft = initialDrafts[DEFAULT_STORE_KEY] ?? {
  siteNodes: [],
  productNodes: [],
  savedAt: null,
};

function getStoreKey(store: ActiveStoreMeta | null): string {
  return store?.id ?? DEFAULT_STORE_KEY;
}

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
  activeStore: null,
  activePage: "site",
  siteNodes: initialDefaultDraft.siteNodes,
  productNodes: initialDefaultDraft.productNodes,
  draftsByStore: initialDrafts,
  selectedId: null,
  lastSavedAt: initialDefaultDraft.savedAt,

  setActiveStore: (store) =>
    set((state) => {
      const prevKey = getStoreKey(state.activeStore);
      const nextKey = getStoreKey(store);

      const updatedDrafts: DraftsMap = {
        ...state.draftsByStore,
        [prevKey]: {
          siteNodes: state.siteNodes,
          productNodes: state.productNodes,
          savedAt: state.lastSavedAt,
        },
      };

      const targetDraft = updatedDrafts[nextKey] ?? {
        siteNodes: [],
        productNodes: [],
        savedAt: null,
      };

      return {
        activeStore: store,
        activePage: "site",
        siteNodes: targetDraft.siteNodes,
        productNodes: targetDraft.productNodes,
        draftsByStore: updatedDrafts,
        selectedId: null,
        lastSavedAt: targetDraft.savedAt,
      };
    }),

  setActivePage: (page) =>
    set((state) => (state.activePage === page ? state : { activePage: page, selectedId: null })),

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
      updateTargetNodes(state, page, (nodes) => updateNodeText(nodes, nodeId, key, value)),
    ),

  moveUp: (id, page) =>
    set((state) => updateTargetNodes(state, page, (nodes) => moveNode(nodes, id, "up"))),

  moveDown: (id, page) =>
    set((state) => updateTargetNodes(state, page, (nodes) => moveNode(nodes, id, "down"))),

  select: (id) => set({ selectedId: id }),

  remove: (id, page) =>
    set((state) => ({
      ...updateTargetNodes(state, page, (nodes) => removeNode(nodes, id)),
      selectedId: state.selectedId === id ? null : state.selectedId,
    })),

  saveDraft: () => {
    const { activeStore, siteNodes, productNodes, draftsByStore } = get();
    const savedAt = new Date().toISOString();
    const storeKey = getStoreKey(activeStore);
    const nextDrafts: DraftsMap = {
      ...draftsByStore,
      [storeKey]: { siteNodes, productNodes, savedAt },
    };
    persistDrafts(nextDrafts);
    set({ draftsByStore: nextDrafts, lastSavedAt: savedAt });
    return { siteNodes, productNodes };
  },
}));
