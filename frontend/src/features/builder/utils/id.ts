export function createNodeId(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return `node_${crypto.randomUUID()}`;
  }
  return `node_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
}
