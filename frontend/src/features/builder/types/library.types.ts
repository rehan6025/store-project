import type { ComponentType } from "react";

export type CategoryId = "navbar" | "hero" | "product-section" | "footer";

export type NodeContent = Record<string, string>;

export interface CategoryMeta {
  id: CategoryId;
  label: string;
  singleton: boolean;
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
