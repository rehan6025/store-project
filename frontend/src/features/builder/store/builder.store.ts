import { create } from "zustand";
import {
  getComponentById,
  getComponentCategory,
  isCategorySingleton,
} from "../library";
import type { CanvasNode } from "../types";
import {
  addOrReplace,
  moveNode,
  removeNode,
  updateNodeText,
} from "../utils/canvas.utils";
import { createNodeId } from "../utils/id";

export interface BuilderState {
  nodes: CanvasNode[];
  selectedId: string | null;
  addComponent: (componentId: string) => void;
  updateText: (nodeId: string, key: string, value: string) => void;
  moveUp: (id: string) => void;
  moveDown: (id: string) => void;
  select: (id: string | null) => void;
  remove: (id: string) => void;
}

export const useBuilderStore = create<BuilderState>((set) => ({
  nodes: [],
  selectedId: null,

  addComponent: (componentId) => {
    const definition = getComponentById(componentId);
    if (!definition) return;

    const newNode: CanvasNode = {
      id: createNodeId(),
      componentId: definition.id,
      content: { ...definition.defaultContent },
    };

    const singleton = isCategorySingleton(definition.category);

    set((state) => ({
      nodes: addOrReplace(state.nodes, newNode, {
        category: definition.category,
        singleton,
        getCategory: getComponentCategory,
      }),
      selectedId: newNode.id,
    }));
  },

  updateText: (nodeId, key, value) =>
    set((state) => ({
      nodes: updateNodeText(state.nodes, nodeId, key, value),
    })),

  moveUp: (id) =>
    set((state) => ({
      nodes: moveNode(state.nodes, id, "up"),
    })),

  moveDown: (id) =>
    set((state) => ({
      nodes: moveNode(state.nodes, id, "down"),
    })),

  select: (id) => set({ selectedId: id }),

  remove: (id) =>
    set((state) => ({
      nodes: removeNode(state.nodes, id),
      selectedId: state.selectedId === id ? null : state.selectedId,
    })),
}));
