import { getComponentById } from "../../library";
import type { CanvasNode } from "../../types";
import { MoveControls } from "./MoveControls";

interface CanvasItemProps {
  node: CanvasNode;
  isSelected: boolean;
  canMoveUp: boolean;
  canMoveDown: boolean;
  onSelect: (id: string) => void;
  onMoveUp: (id: string) => void;
  onMoveDown: (id: string) => void;
  onRemove: (id: string) => void;
  onUpdateText: (nodeId: string, key: string, value: string) => void;
}

export function CanvasItem({
  node,
  isSelected,
  canMoveUp,
  canMoveDown,
  onSelect,
  onMoveUp,
  onMoveDown,
  onRemove,
  onUpdateText,
}: CanvasItemProps) {
  const definition = getComponentById(node.componentId);
  if (!definition) return null;

  const { Component, name } = definition;

  return (
    <div
      onClick={(event) => {
        event.stopPropagation();
        onSelect(node.id);
      }}
      className="group relative"
    >
      <Component
        content={node.content}
        onEdit={(key, value) => onUpdateText(node.id, key, value)}
      />

      {isSelected ? (
        <>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-10 ring-2 ring-inset ring-gray-900"
          />
          <MoveControls
            label={name}
            canMoveUp={canMoveUp}
            canMoveDown={canMoveDown}
            onMoveUp={() => onMoveUp(node.id)}
            onMoveDown={() => onMoveDown(node.id)}
            onRemove={() => onRemove(node.id)}
          />
        </>
      ) : (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 transition ring-1 ring-inset ring-transparent group-hover:ring-gray-300"
        />
      )}
    </div>
  );
}
