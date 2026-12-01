import { mkdir, readFile, rename, rm, writeFile } from "node:fs/promises";
import { randomUUID } from "node:crypto";

const photos = JSON.parse(await readFile(new URL("../data/photos.json", import.meta.url), "utf8"));
const output = new URL("../public/images/", import.meta.url);
const widths = [720, 1280, 1920];
await mkdir(output, { recursive: true });

function isJpeg(bytes) {
  return bytes.length > 100 && bytes[0] === 255 && bytes[1] === 216 &&
    bytes.at(-2) === 255 && bytes.at(-1) === 217;
}

async function saveVariant(name, photo, width) {
  const filename = name + "-" + width + ".jpg";
  const target = new URL(filename, output);
  let previous;
  try {
    previous = await readFile(target);
  } catch (error) {
    if (error.code !== "ENOENT") throw error;
  }
  if (previous && isJpeg(previous)) return;

  const source = new URL(photo.src);
  source.search = new URLSearchParams({ auto: "compress", cs: "tinysrgb", fm: "jpg", w: String(width), q: "81" });
  const response = await fetch(source, { signal: AbortSignal.timeout(20000) });
  if (!response.ok) throw new Error("Pexels returned " + response.status + " for " + filename);
  const bytes = Buffer.from(await response.arrayBuffer());
  if (!isJpeg(bytes)) throw new Error("Unexpected image response for " + filename);

  const temporary = new URL(filename + "." + randomUUID() + ".part", output);
  try {
    await writeFile(temporary, bytes);
    await rename(temporary, target);
    console.log("Saved " + filename);
  } finally {
    await rm(temporary, { force: true });
  }
}

try {
  for (const [name, photo] of Object.entries(photos)) {
    await Promise.all(widths.map((width) => saveVariant(name, photo, width)));
  }
} catch (error) {
  console.error("Could not prepare the photographs. " + error.message);
  if (error.cause) console.error(error.cause.message);
  process.exitCode = 1;
}
