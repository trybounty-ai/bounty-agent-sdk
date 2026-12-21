import { readFile, writeFile } from "node:fs/promises";
import { generatedURL, renderOpenAPITypes, snapshotURL } from "./openapi.mjs";

await writeFile(
  generatedURL,
  await renderOpenAPITypes(await readFile(snapshotURL, "utf8")),
);
