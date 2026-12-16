import type { NodeContent } from "./library.types";

export interface CanvasNode {
  id: string;
  componentId: string;
  content: NodeContent;
}
