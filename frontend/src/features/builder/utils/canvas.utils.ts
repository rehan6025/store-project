import type { CanvasNode, CategoryId } from "../types";

export type MoveDirection = "up" | "down";

export interface AddOrReplaceOptions {
  category: CategoryId;
  singleton: boolean;
  getCategory: (componentId: string) => CategoryId | undefined;
}

/**
 * Ensures any navbar node stays at the top and any footer node stays at the bottom
 * while preserving the relative order of all middle sections.
 */
function normalizePinnedOrder(
  nodes: CanvasNode[],
  getCategory: (componentId: string) => CategoryId | undefined,
): CanvasNode[] {
  const navbars: CanvasNode[] = [];
  const middle: CanvasNode[] = [];
  const footers: CanvasNode[] = [];

  for (const node of nodes) {
    const category = getCategory(node.componentId);
    if (category === "navbar") {
      navbars.push(node);
    } else if (category === "footer") {
      footers.push(node);
    } else {
      middle.push(node);
    }
  }

  return [...navbars, ...middle, ...footers];
}

/**
 * Adds a new node to the canvas, replacing an existing node of the same category
 * when `singleton` is true, and pinning navbar at the top and footer at the bottom.
 */
export function addOrReplace(
  nodes: CanvasNode[],
  newNode: CanvasNode,
  options: AddOrReplaceOptions,
): CanvasNode[] {
  const { category, singleton, getCategory } = options;

  if (singleton) {
    const existingIndex = nodes.findIndex(
      (node) => getCategory(node.componentId) === category,
    );

    if (existingIndex !== -1) {
      const replaced = nodes.map((node, index) =>
        index === existingIndex ? newNode : node,
      );
      return normalizePinnedOrder(replaced, getCategory);
    }
  }

  return normalizePinnedOrder([...nodes, newNode], getCategory);
}

/**
 * Moves a node one position up or down. Returns the original array reference if no move occurs.
 */
export function moveNode(
  nodes: CanvasNode[],
  id: string,
  direction: MoveDirection,
): CanvasNode[] {
  const index = nodes.findIndex((node) => node.id === id);
  if (index === -1) return nodes;

  const targetIndex = direction === "up" ? index - 1 : index + 1;
  if (targetIndex < 0 || targetIndex >= nodes.length) return nodes;

  const next = [...nodes];
  const current = next[index];
  next[index] = next[targetIndex];
  next[targetIndex] = current;
  return next;
}

/**
 * Removes a node by id.
 */
export function removeNode(nodes: CanvasNode[], id: string): CanvasNode[] {
  return nodes.filter((node) => node.id !== id);
}

/**
 * Updates a single text field inside a node's content map.
 */
export function updateNodeText(
  nodes: CanvasNode[],
  nodeId: string,
  key: string,
  value: string,
): CanvasNode[] {
  return nodes.map((node) => {
    if (node.id !== nodeId) return node;
    if (node.content[key] === value) return node;
    return {
      ...node,
      content: {
        ...node.content,
        [key]: value,
      },
    };
  });
}
