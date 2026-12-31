import { create } from "zustand";
import { getStoredMerchantToken } from "@/lib/apiClient";
import { getApiErrorMessage } from "@/lib/apiError";
import {
  buildStoreConfigContent,
  fetchDraftConfig,
  saveDraftConfig,
  type BuilderDraftSnapshot,
} from "../api/storeConfigApi";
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

function parseNumericStoreId(id: string): number | null {
  if (!/^\d+$/.test(id)) return null;
  const parsed = Number(id);
  return Number.isSafeInteger(parsed) && parsed > 0 ? parsed : null;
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
  isLoadingDraft: boolean;
  isSavingDraft: boolean;
  draftError: string | null;
  setActiveStore: (store: ActiveStoreMeta | null) => void;
  setActivePage: (page: BuilderPageMode) => void;
  clearDraftError: () => void;
  addComponent: (componentId: string, page?: BuilderPageMode) => void;
  updateText: (nodeId: string, key: string, value: string, page?: BuilderPageMode) => void;
  moveUp: (id: string, page?: BuilderPageMode) => void;
  moveDown: (id: string, page?: BuilderPageMode) => void;
  select: (id: string | null) => void;
  remove: (id: string, page?: BuilderPageMode) => void;
  loadActiveStoreDraft: () => Promise<void>;
  saveDraft: () => { siteNodes: CanvasNode[]; productNodes: CanvasNode[] };
  syncDraftToBackend: () => Promise<boolean>;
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
  isLoadingDraft: false,
  isSavingDraft: false,
  draftError: null,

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
        draftError: null,
      };
    }),

  setActivePage: (page) =>
    set((state) => (state.activePage === page ? state : { activePage: page, selectedId: null })),

  clearDraftError: () => set({ draftError: null }),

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

  loadActiveStoreDraft: async () => {
    const { activeStore } = get();
    if (!activeStore || !getStoredMerchantToken()) return;
    const numericId = parseNumericStoreId(activeStore.id);
    if (numericId === null) return;

    set({ isLoadingDraft: true, draftError: null });
    try {
      const response = await fetchDraftConfig(numericId);
      const rawSnapshot = response.meta?.builderDraft as Partial<BuilderDraftSnapshot> | undefined;

      if (rawSnapshot && typeof rawSnapshot === "object") {
        const siteNodes = isCanvasNodeArray(rawSnapshot.siteNodes) ? rawSnapshot.siteNodes : [];
        const productNodes = isCanvasNodeArray(rawSnapshot.productNodes)
          ? rawSnapshot.productNodes
          : [];
        const savedAt = typeof rawSnapshot.savedAt === "string" ? rawSnapshot.savedAt : null;

        set((state) => {
          if (state.activeStore?.id !== activeStore.id) return { isLoadingDraft: false };
          const nextDrafts: DraftsMap = {
            ...state.draftsByStore,
            [activeStore.id]: { siteNodes, productNodes, savedAt },
          };
          persistDrafts(nextDrafts);
          return {
            siteNodes,
            productNodes,
            draftsByStore: nextDrafts,
            lastSavedAt: savedAt,
            selectedId: null,
            isLoadingDraft: false,
            draftError: null,
          };
        });
        return;
      }

      set({ isLoadingDraft: false, draftError: null });
    } catch (error) {
      set({
        isLoadingDraft: false,
        draftError: getApiErrorMessage(
          error,
          "Could not load draft from server. Using local copy.",
        ),
      });
    }
  },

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

  syncDraftToBackend: async () => {
    const { activeStore, siteNodes, productNodes, lastSavedAt } = get();
    if (!activeStore || !getStoredMerchantToken()) return true;
    const numericId = parseNumericStoreId(activeStore.id);
    if (numericId === null) return true;

    const savedAt = lastSavedAt ?? new Date().toISOString();
    set({ isSavingDraft: true, draftError: null });
    try {
      await saveDraftConfig(numericId, {
        schemaVersion: "1.0.0",
        contentJson: buildStoreConfigContent(activeStore.name, siteNodes, productNodes, savedAt),
      });
      set({ isSavingDraft: false, draftError: null });
      return true;
    } catch (error) {
      set({
        isSavingDraft: false,
        draftError: getApiErrorMessage(
          error,
          "Draft saved locally, but failed to sync to backend.",
        ),
      });
      return false;
    }
  },
}));
