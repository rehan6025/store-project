import {
  getNodesForPage,
  selectSelectedId,
  useBuilderStore,
} from "../store";
import type { BuilderPageMode } from "../types";

export function useSelectedNode(page?: BuilderPageMode) {
  const nodes = useBuilderStore((state) => getNodesForPage(state, page));
  const selectedId = useBuilderStore(selectSelectedId);

  const selectedIndex = selectedId
    ? nodes.findIndex((node) => node.id === selectedId)
    : -1;
  const selectedNode = selectedIndex !== -1 ? nodes[selectedIndex] : null;

  const canMoveUp = selectedIndex > 0;
  const canMoveDown = selectedIndex !== -1 && selectedIndex < nodes.length - 1;

  return {
    selectedId,
    selectedNode,
    selectedIndex,
    totalNodes: nodes.length,
    canMoveUp,
    canMoveDown,
  };
}
