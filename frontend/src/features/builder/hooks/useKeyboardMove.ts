import { useEffect } from "react";
import { useBuilderStore } from "../store";
import type { BuilderPageMode } from "../types";
import { useSelectedNode } from "./useSelectedNode";

function isEditableTarget(target: EventTarget | null): boolean {
  const element = target instanceof HTMLElement ? target : document.activeElement;
  if (!(element instanceof HTMLElement)) return false;

  if (element.isContentEditable) return true;
  const tagName = element.tagName;
  return tagName === "INPUT" || tagName === "TEXTAREA" || tagName === "SELECT";
}

export function useKeyboardMove(page?: BuilderPageMode): void {
  const { selectedId, canMoveUp, canMoveDown } = useSelectedNode(page);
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
        moveUp(selectedId, page);
      } else if (event.key === "ArrowDown" && canMoveDown) {
        event.preventDefault();
        moveDown(selectedId, page);
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [page, selectedId, canMoveUp, canMoveDown, moveUp, moveDown, select]);
}
