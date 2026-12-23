import fs from "node:fs";
import path from "node:path";

describe("retired research folder", () => {
  it("is not recreated: research belongs in the content pages", () => {
    expect(fs.existsSync(path.join(process.cwd(), "ai/research"))).toBe(false);
  });
});
