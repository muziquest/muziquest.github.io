import { mkdir, readFile, writeFile } from "node:fs/promises";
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

for (const [index, { id, size, url }] of downloads.entries()) {
  const response = await fetch(url, {
    signal: AbortSignal.timeout(30_000),
    headers: {
      "User-Agent": "muziquest.github.io artwork build",
    },
  });

  if (!response.ok) {
    throw new Error(
      `Failed to download artwork for release group ${id} (${size}px): ${response.status} ${response.statusText}`,
    );
  }

  const contentType = response.headers.get("content-type");
  if (contentType && !contentType.startsWith("image/")) {
    throw new Error(
      `Unexpected content type for release group ${id} (${size}px): ${contentType}`,
    );
  }

  const image = Buffer.from(await response.arrayBuffer());
  if (image.length === 0) {
    throw new Error(
      `Downloaded empty artwork for release group ${id} (${size}px)`,
    );
  }

  const outputDirectory = path.join("public", "musicbrainz", id);
  await mkdir(outputDirectory, { recursive: true });
  await writeFile(path.join(outputDirectory, `front-${size}`), image);

  if (index < downloads.length - 1) {
    await delay(500);
  }
}

console.log(`Downloaded ${downloads.length} MusicBrainz cover images.`);
