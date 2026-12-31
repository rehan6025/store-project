import { create } from "zustand";
import {
  createStoreRequest,
  fetchStoresRequest,
  mapBackendStoreToUserStore,
  updateStoreRequest,
} from "../features/dashboard/api/storesApi";
import type { UserStore, CreateStoreInput, UpdateStoreInput } from "../features/dashboard/types";
import { getApiErrorMessage } from "../lib/apiError";

export type { UserStore, CreateStoreInput, UpdateStoreInput };

export interface DashboardState {
  stores: UserStore[];
  searchQuery: string;
  selectedStore: UserStore | null;
  isCreateModalOpen: boolean;
  isDetailsModalOpen: boolean;
  isLoading: boolean;
  isSubmitting: boolean;
  error: string | null;

  // Actions
  setSearchQuery: (query: string) => void;
  clearError: () => void;
  fetchStores: (ownerUserId?: number) => Promise<void>;
  addStore: (input: CreateStoreInput) => Promise<UserStore | null>;
  updateStore: (id: string, updates: UpdateStoreInput) => Promise<boolean>;
  deleteStore: (id: string) => void;
  setSelectedStore: (store: UserStore | null) => void;
  setCreateModalOpen: (open: boolean) => void;
  setDetailsModalOpen: (open: boolean) => void;
}

function parseNumericStoreId(id: string): number | null {
  if (!/^\d+$/.test(id)) return null;
  const parsed = Number(id);
  return Number.isSafeInteger(parsed) && parsed > 0 ? parsed : null;
}

export const useDashboardStore = create<DashboardState>((set) => ({
  stores: [],
  searchQuery: "",
  selectedStore: null,
  isCreateModalOpen: false,
  isDetailsModalOpen: false,
  isLoading: false,
  isSubmitting: false,
  error: null,

  setSearchQuery: (query) => set({ searchQuery: query }),
  clearError: () => set({ error: null }),

  fetchStores: async (ownerUserId) => {
    set({ isLoading: true, error: null });
    try {
      const backendStores = await fetchStoresRequest({ limit: 100, offset: 0 });
      // Backend GET /stores returns all stores; filter to the signed-in merchant when known.
      const filtered =
        ownerUserId !== undefined
          ? backendStores.filter((store) => store.ownerUserId === ownerUserId)
          : backendStores;
      set({
        stores: filtered.map(mapBackendStoreToUserStore),
        isLoading: false,
        error: null,
      });
    } catch (error) {
      set({
        isLoading: false,
        error: getApiErrorMessage(error, "Failed to load stores."),
      });
    }
  },

  addStore: async (input) => {
    set({ isSubmitting: true, error: null });
    try {
      const created = await createStoreRequest({
        name: input.name,
        slug: input.slug,
        allowsDelivery: input.allowsDelivery,
        allowsPickup: input.allowsPickup,
      });
      const newStore = mapBackendStoreToUserStore(created);
      set((state) => ({
        stores: [newStore, ...state.stores],
        isCreateModalOpen: false,
        isSubmitting: false,
        error: null,
      }));
      return newStore;
    } catch (error) {
      set({
        isSubmitting: false,
        error: getApiErrorMessage(error, "Failed to create store."),
      });
      return null;
    }
  },

  updateStore: async (id, updates) => {
    const numericId = parseNumericStoreId(id);
    if (numericId === null) {
      set({ error: "Invalid store ID." });
      return false;
    }

    set({ isSubmitting: true, error: null });
    try {
      const updated = await updateStoreRequest(numericId, {
        name: updates.name,
        slug: updates.slug,
        allowsDelivery: updates.allowsDelivery,
        allowsPickup: updates.allowsPickup,
      });
      const mapped = mapBackendStoreToUserStore(updated);

      set((state) => {
        const updatedStores = state.stores.map((store) =>
          store.id === id
            ? {
                ...mapped,
                status: updates.status ?? store.status,
                productsCount: updates.productsCount ?? store.productsCount,
              }
            : store,
        );
        const updatedSelected =
          state.selectedStore?.id === id
            ? (updatedStores.find((s) => s.id === id) ?? null)
            : state.selectedStore;

        return {
          stores: updatedStores,
          selectedStore: updatedSelected,
          isSubmitting: false,
          error: null,
        };
      });
      return true;
    } catch (error) {
      set({
        isSubmitting: false,
        error: getApiErrorMessage(error, "Failed to update store."),
      });
      return false;
    }
  },

  // Note: Backend does not currently expose DELETE /stores/:id; removes locally only.
  deleteStore: (id) =>
    set((state) => ({
      stores: state.stores.filter((store) => store.id !== id),
      selectedStore: state.selectedStore?.id === id ? null : state.selectedStore,
      isDetailsModalOpen: state.selectedStore?.id === id ? false : state.isDetailsModalOpen,
    })),

  setSelectedStore: (store) =>
    set({
      selectedStore: store,
      isDetailsModalOpen: store !== null,
      error: null,
    }),

  setCreateModalOpen: (open) => set({ isCreateModalOpen: open, error: null }),
  setDetailsModalOpen: (open) => set({ isDetailsModalOpen: open, error: null }),
}));
