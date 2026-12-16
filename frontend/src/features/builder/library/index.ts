import type {
  BuilderPageMode,
  CategoryId,
  CategoryMeta,
  LibraryComponent,
} from "../types";
import { CATEGORIES } from "./categories";
import { COMPONENTS_BY_CATEGORY, LIBRARY_COMPONENTS } from "./registry";

const CATEGORY_MAP = new Map<CategoryId, CategoryMeta>(
  CATEGORIES.map((category) => [category.id, category]),
);

const COMPONENT_MAP = new Map<string, LibraryComponent>(
  LIBRARY_COMPONENTS.map((component) => [component.id, component]),
);

export { CATEGORIES, COMPONENTS_BY_CATEGORY, LIBRARY_COMPONENTS };

export function getCategoriesForPage(page: BuilderPageMode): CategoryMeta[] {
  return CATEGORIES.filter((category) => category.pages.includes(page));
}

export function getCategoryById(id: CategoryId): CategoryMeta | undefined {
  return CATEGORY_MAP.get(id);
}

export function isCategorySingleton(id: CategoryId): boolean {
  return CATEGORY_MAP.get(id)?.singleton ?? false;
}

export function getComponentById(id: string): LibraryComponent | undefined {
  return COMPONENT_MAP.get(id);
}

export function getComponentsByCategory(categoryId: CategoryId): LibraryComponent[] {
  return COMPONENTS_BY_CATEGORY[categoryId];
}

export function getComponentCategory(componentId: string): CategoryId | undefined {
  return COMPONENT_MAP.get(componentId)?.category;
}
