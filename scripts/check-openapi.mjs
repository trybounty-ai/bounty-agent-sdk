import { readFile } from "node:fs/promises";
import {
  fetchOpenAPIContract,
  generatedURL,
  openapiURL,
  renderOpenAPITypes,
  serializeOpenAPIContract,
  sha256,
  snapshotURL,
} from "./openapi.mjs";

const [snapshotText, generatedText] = await Promise.all([
  readFile(snapshotURL, "utf8"),
  readFile(generatedURL, "utf8"),
]);

if (generatedText !== await renderOpenAPITypes(snapshotText)) {
  throw new Error(
    "The generated Agent declarations do not match the pinned OpenAPI snapshot. Run pnpm openapi:generate and review the result.",
  );
}

if (process.argv.includes("--live")) {
  const liveContract = await fetchOpenAPIContract();
  if (serializeOpenAPIContract(liveContract) !== snapshotText) {
    throw new Error(
      `The pinned Agent OpenAPI snapshot differs from ${openapiURL}. Deploy the API change or merge the OpenAPI sync pull request before publishing.`,
    );
  }
}

console.log(
  `Agent OpenAPI declarations match the pinned snapshot (${sha256(snapshotText).slice(0, 12)}).`,
);
