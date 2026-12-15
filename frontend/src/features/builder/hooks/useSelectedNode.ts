import {
  selectNodes,
  selectSelectedId,
  selectSelectedNode,
  selectSelectedNodeIndex,
  useBuilderStore,
} from "../store";

export function useSelectedNode() {
  const nodes = useBuilderStore(selectNodes);
  const selectedId = useBuilderStore(selectSelectedId);
  const selectedNode = useBuilderStore(selectSelectedNode);
  const selectedIndex = useBuilderStore(selectSelectedNodeIndex);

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
