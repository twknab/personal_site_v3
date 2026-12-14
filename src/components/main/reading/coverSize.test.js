import fs from "fs";
import path from "path";

// Covers show at 58x87 px. Full-size downloads (1024 px, up to 210 KB each)
// once made the reading list fetch 2 MB to draw thumbnails. Covers are
// stored at most 261 px on their long side (three times the shown height),
// which keeps each well under this limit. A new cover that fails here
// needs shrinking, e.g. `sips -Z 261 -s formatOptions 82 <file>`.
const COVERS = path.join(__dirname, "../../../assets/images/book-covers");
const MAX_BYTES = 60 * 1024;

describe("book covers", () => {
  const files = fs.readdirSync(COVERS).filter((f) => !f.startsWith("."));

  it("has covers to check", () => {
    expect(files.length).toBeGreaterThan(0);
  });

  it.each(files)("%s is small enough for a thumbnail", (file) => {
    expect(fs.statSync(path.join(COVERS, file)).size).toBeLessThanOrEqual(MAX_BYTES);
  });
});
