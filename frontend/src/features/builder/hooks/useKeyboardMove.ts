import { useEffect } from "react";
import { useBuilderStore } from "../store";
import { useSelectedNode } from "./useSelectedNode";

function isEditableTarget(target: EventTarget | null): boolean {
  const element = target instanceof HTMLElement ? target : document.activeElement;
  if (!(element instanceof HTMLElement)) return false;

  if (element.isContentEditable) return true;
  const tagName = element.tagName;
  return tagName === "INPUT" || tagName === "TEXTAREA" || tagName === "SELECT";
}

export function useKeyboardMove(): void {
  const { selectedId, canMoveUp, canMoveDown } = useSelectedNode();
  const moveUp = useBuilderStore((state) => state.moveUp);
  const moveDown = useBuilderStore((state) => state.moveDown);
  const select = useBuilderStore((state) => state.select);

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        if (
          document.activeElement instanceof HTMLElement &&
          document.activeElement.isContentEditable
        ) {
          document.activeElement.blur();
        }
        if (selectedId !== null) {
          select(null);
        }
        return;
      }

      if (!selectedId) return;
      if (isEditableTarget(event.target)) return;

      if (event.key === "ArrowUp" && canMoveUp) {
        event.preventDefault();
        moveUp(selectedId);
      } else if (event.key === "ArrowDown" && canMoveDown) {
        event.preventDefault();
        moveDown(selectedId);
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedId, canMoveUp, canMoveDown, moveUp, moveDown, select]);
}
