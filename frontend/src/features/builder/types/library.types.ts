import type { ComponentType } from "react";

export type BuilderPageMode = "site" | "product";

export type CategoryId =
  | "navbar"
  | "hero"
  | "product-section"
  | "product-overview"
  | "product-details"
  | "product-social"
  | "footer";

export type NodeContent = Record<string, string>;

export interface CategoryMeta {
  id: CategoryId;
  label: string;
  singleton: boolean;
  pages: readonly BuilderPageMode[];
}

export interface LibraryComponentProps {
  content: NodeContent;
  onEdit: (key: string, value: string) => void;
}

export interface LibraryComponent {
  id: string;
  category: CategoryId;
  name: string;
  Component: ComponentType<LibraryComponentProps>;
  defaultContent: NodeContent;
}
