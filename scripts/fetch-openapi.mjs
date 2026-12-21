import { writeFile } from "node:fs/promises";
import {
  fetchOpenAPIContract,
  openapiURL,
  serializeOpenAPIContract,
  sha256,
  snapshotURL,
} from "./openapi.mjs";

const snapshotText = serializeOpenAPIContract(await fetchOpenAPIContract());
await writeFile(snapshotURL, snapshotText);

console.log(
  `Fetched the Agent OpenAPI contract from ${openapiURL} (${sha256(snapshotText).slice(0, 12)}).`,
);
