// DEV B owns this module. Implement task operations here.
export function createTask(title) {
  const cleanTitle = String(title ?? "").trim();
  if (!cleanTitle) throw new Error("Task title is required");
  return {
    id: globalThis.crypto?.randomUUID?.() ?? `task-${Date.now()}`,
    title: cleanTitle,
    status: "todo"
  };
}
