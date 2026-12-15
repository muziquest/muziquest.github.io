import { mkdir, readFile, stat, writeFile } from "node:fs/promises";
import path from "node:path";
import { setTimeout as delay } from "node:timers/promises";

const releaseDataPaths = ["app/2025/data.json", "app/2026/data.json"];
const releaseGroups = (
  await Promise.all(
    releaseDataPaths.map(async (file) =>
      Object.values(JSON.parse(await readFile(file, "utf8"))).flat(),
    ),
  )
).flat();
const releaseGroupIds = [...new Set(releaseGroups.map(({ id }) => id))];
const artworkSizes = [250, 500];
const downloads = releaseGroupIds.flatMap((id) =>
  artworkSizes.map((size) => ({
    id,
    size,
    url: `https://coverartarchive.org/release-group/${id}/front-${size}`,
  })),
);

const MAX_ATTEMPTS = 3;

for (const [index, { id, size, url }] of downloads.entries()) {
  const outputPath = path.join("public", "musicbrainz", id, `front-${size}`);

  try {
    const existing = await stat(outputPath);
    if (existing.isFile() && existing.size > 0) {
      console.log(
        `[${index + 1}/${downloads.length}] skip (cached) ${id} ${size}px`,
      );
      continue;
    }
  } catch {
    // File doesn't exist yet — download it.
  }

  console.log(`[${index + 1}/${downloads.length}] downloading ${id} ${size}px`);

  let image;
  for (let attempt = 1; attempt <= MAX_ATTEMPTS; attempt++) {
    try {
      const response = await fetch(url, {
        signal: AbortSignal.timeout(30_000),
        headers: {
          "User-Agent": "muziquest.github.io artwork build",
        },
      });

      if (!response.ok) {
        throw Object.assign(
          new Error(`${response.status} ${response.statusText}`),
          { permanent: response.status >= 400 && response.status < 500 },
        );
      }

      const contentType = response.headers.get("content-type");
      if (contentType && !contentType.startsWith("image/")) {
        throw new Error(`Unexpected content type: ${contentType}`);
      }

      image = Buffer.from(await response.arrayBuffer());
      if (image.length === 0) {
        throw new Error("Downloaded empty artwork");
      }
      break;
    } catch (err) {
      if (err.permanent || attempt === MAX_ATTEMPTS) {
        throw new Error(
          `Failed to download artwork for release group ${id} (${size}px): ${err.cause?.code ?? err.message}`,
        );
      }
      console.log(
        `  attempt ${attempt}/${MAX_ATTEMPTS} failed (${err.cause?.code ?? err.message}), retrying...`,
      );
      await delay(2000 * attempt);
    }
  }

  await mkdir(path.dirname(outputPath), { recursive: true });
  await writeFile(outputPath, image);

  if (index < downloads.length - 1) {
    await delay(500);
  }
}

console.log(`Downloaded ${downloads.length} MusicBrainz cover images.`);
