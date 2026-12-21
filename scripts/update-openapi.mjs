import { writeFile } from "node:fs/promises";
import {
  fetchOpenAPIContract,
  generatedURL,
  openapiURL,
  renderOpenAPITypes,
  serializeOpenAPIContract,
  sha256,
  snapshotURL,
} from "./openapi.mjs";

const contract = await fetchOpenAPIContract();
const snapshotText = serializeOpenAPIContract(contract);
const generatedText = await renderOpenAPITypes(snapshotText);

await Promise.all([
  writeFile(snapshotURL, snapshotText),
  writeFile(generatedURL, generatedText),
]);

console.log(
  `Updated Agent OpenAPI from ${openapiURL} (${sha256(snapshotText).slice(0, 12)}).`,
);
