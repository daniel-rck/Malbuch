import { expect, it, vi } from "vitest";
import { loadProgress } from "./db.ts";

vi.mock("../../lib/db/db.ts", () => ({
  getDB: () => Promise.reject(new Error("blocked")),
}));

// An empty progress here would be stored over the real one.
it("reports progress it could not read instead of an empty one", async () => {
  expect(await loadProgress()).toBeNull();
});
