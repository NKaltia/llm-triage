import { describe, expect, it } from "vitest";

import { PROJECT_NAME } from "./index.js";

describe("project skeleton", () => {
  it("exposes the project name", () => {
    expect(PROJECT_NAME).toBe("triage");
  });
});
