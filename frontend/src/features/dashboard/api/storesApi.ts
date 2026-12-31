import { apiClient } from "@/lib/apiClient";
import type { StorePlan, UserStore } from "../types";

export interface BackendStore {
  id: number;
  ownerUserId: number;
  name: string;
  slug: string;
  plan: StorePlan;
  allowsDelivery: boolean;
  allowsPickup: boolean;
  createdAt: string;
}

export interface CreateStorePayload {
  name: string;
  slug: string;
  allowsDelivery?: boolean;
  allowsPickup?: boolean;
}

export interface UpdateStorePayload {
  name?: string;
  slug?: string;
  allowsDelivery?: boolean;
  allowsPickup?: boolean;
}

export function mapBackendStoreToUserStore(store: BackendStore): UserStore {
  return {
    id: String(store.id),
    ownerUserId: store.ownerUserId,
    name: store.name,
    slug: store.slug,
    plan: store.plan,
    allowsDelivery: store.allowsDelivery,
    allowsPickup: store.allowsPickup,
    productsCount: 0,
    status: "active",
    createdAt: store.createdAt.split("T")[0] ?? store.createdAt,
  };
}

export async function fetchStoresRequest(params?: {
  limit?: number;
  offset?: number;
}): Promise<BackendStore[]> {
  const { data } = await apiClient.get<BackendStore[]>("/stores", {
    params: {
      limit: params?.limit ?? 100,
      offset: params?.offset ?? 0,
    },
  });
  return data;
}

export async function fetchStoreByIdRequest(storeId: number): Promise<BackendStore> {
  const { data } = await apiClient.get<BackendStore>(`/stores/${storeId}`);
  return data;
}

export async function fetchStoreBySlugRequest(slug: string): Promise<BackendStore> {
  const { data } = await apiClient.get<BackendStore>(
    `/stores/slug/${encodeURIComponent(slug.trim().toLowerCase())}`,
  );
  return data;
}

export async function createStoreRequest(input: CreateStorePayload): Promise<BackendStore> {
  const { data } = await apiClient.post<BackendStore>("/stores", {
    name: input.name.trim(),
    slug: input.slug
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9-]/g, "-"),
    allowsDelivery: input.allowsDelivery,
    allowsPickup: input.allowsPickup,
  });
  return data;
}

export async function updateStoreRequest(
  storeId: number,
  input: UpdateStorePayload,
): Promise<BackendStore> {
  const payload: UpdateStorePayload = {};
  if (input.name !== undefined) payload.name = input.name.trim();
  if (input.slug !== undefined) {
    payload.slug = input.slug
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9-]/g, "-");
  }
  if (input.allowsDelivery !== undefined) payload.allowsDelivery = input.allowsDelivery;
  if (input.allowsPickup !== undefined) payload.allowsPickup = input.allowsPickup;

  const { data } = await apiClient.patch<BackendStore>(`/stores/${storeId}`, payload);
  return data;
}
