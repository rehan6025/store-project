import { apiClient } from "@/lib/apiClient";
import type { Section, StoreSchema, Theme } from "@/features/renderer/types";
import type { CanvasNode } from "../types";

export interface BuilderDraftSnapshot {
  siteNodes: CanvasNode[];
  productNodes: CanvasNode[];
  savedAt: string;
}

export interface StoreConfigContentPayload {
  meta?: {
    name: string;
    builderDraft?: BuilderDraftSnapshot;
    [key: string]: unknown;
  };
  theme: Theme;
  pages: Array<{
    id: string;
    slug: string;
    title: string;
    sections: Section[];
  }>;
}

export interface DraftConfigResponse extends StoreSchema {
  isDraft: boolean;
}

export interface SaveDraftPayload {
  schemaVersion?: string;
  contentJson: StoreConfigContentPayload;
}

export interface SaveDraftResponse extends StoreSchema {
  status: string;
}

export interface PublishConfigPayload {
  schemaVersion?: string;
  contentJson: StoreConfigContentPayload;
}

export interface ConfigHistoryItem {
  id: number;
  version: number;
  schemaVersion: string;
  status: string;
  createdAt: string;
  updatedAt: string;
}

const DEFAULT_THEME: Theme = {
  colors: {
    primary: "#111827",
    background: "#ffffff",
    text: "#111827",
  },
  fonts: {
    heading: "Inter",
    body: "Inter",
  },
};

function mapNodeToSchemaSection(node: CanvasNode): Section {
  if (node.componentId.startsWith("hero")) {
    return {
      id: node.id,
      type: "hero",
      props: {
        heading: node.content.headline ?? "",
        subheading: node.content.subtitle,
        ctaText: node.content.primaryCta,
        ctaHref: "/products",
      },
    };
  }

  if (
    node.componentId === "product-grid" ||
    node.componentId === "product-featured" ||
    node.componentId === "product-related"
  ) {
    return {
      id: node.id,
      type: "product-grid",
      props: {
        title: node.content.heading ?? node.content.title,
        columns: node.componentId === "product-featured" ? 1 : 3,
        categoryId: "all",
      },
    };
  }

  if (node.componentId.startsWith("footer")) {
    return {
      id: node.id,
      type: "footer",
      props: {
        copyrightText: node.content.copyright,
      },
    };
  }

  return {
    id: node.id,
    type: "text-block",
    props: {
      heading: node.content.heading ?? node.content.title ?? node.content.brand,
      body:
        node.content.description ??
        node.content.body ??
        node.content.subtitle ??
        node.content.tagline ??
        "",
    },
  };
}

export function buildStoreConfigContent(
  storeName: string,
  siteNodes: CanvasNode[],
  productNodes: CanvasNode[],
  savedAt: string,
): StoreConfigContentPayload {
  const pages: StoreConfigContentPayload["pages"] = [
    {
      id: "page_home",
      slug: "/",
      title: `${storeName} — Home`,
      sections: siteNodes.map(mapNodeToSchemaSection),
    },
  ];

  if (productNodes.length > 0) {
    pages.push({
      id: "page_product",
      slug: "/product",
      title: `${storeName} — Product`,
      sections: productNodes.map(mapNodeToSchemaSection),
    });
  }

  return {
    meta: {
      name: storeName,
      builderDraft: {
        siteNodes,
        productNodes,
        savedAt,
      },
    },
    theme: DEFAULT_THEME,
    pages,
  };
}

export async function fetchActiveConfig(storeId: number): Promise<StoreSchema> {
  const { data } = await apiClient.get<StoreSchema>(`/stores/${storeId}/config`);
  return data;
}

export async function fetchActiveConfigBySlug(slug: string): Promise<StoreSchema> {
  const { data } = await apiClient.get<StoreSchema>(
    `/storefront/${encodeURIComponent(slug.trim().toLowerCase())}/config`,
  );
  return data;
}

export async function fetchDraftConfig(storeId: number): Promise<DraftConfigResponse> {
  const { data } = await apiClient.get<DraftConfigResponse>(`/stores/${storeId}/config/draft`);
  return data;
}

export async function saveDraftConfig(
  storeId: number,
  payload: SaveDraftPayload,
): Promise<SaveDraftResponse> {
  const { data } = await apiClient.post<SaveDraftResponse>(
    `/stores/${storeId}/config/draft`,
    payload,
  );
  return data;
}

export async function publishConfig(
  storeId: number,
  payload: PublishConfigPayload,
): Promise<StoreSchema> {
  const { data } = await apiClient.post<StoreSchema>(`/stores/${storeId}/config/publish`, payload);
  return data;
}

export async function fetchConfigHistory(storeId: number): Promise<ConfigHistoryItem[]> {
  const { data } = await apiClient.get<ConfigHistoryItem[]>(`/stores/${storeId}/config/history`);
  return data;
}

export async function rollbackConfig(storeId: number, targetVersion: number): Promise<StoreSchema> {
  const { data } = await apiClient.post<StoreSchema>(`/stores/${storeId}/config/rollback`, {
    targetVersion,
  });
  return data;
}
