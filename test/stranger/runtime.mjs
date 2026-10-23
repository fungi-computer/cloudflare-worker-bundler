import assert from "node:assert/strict";
import {
  buildAssets,
  handleAssetRequest,
} from "@fungi.computer/cloudflare-worker-bundler/assets";

// Puffball uses this standalone entry, not the workerd-only bundler entry.
const { manifest, storage } = await buildAssets({
  "/answer.txt": "forty-two",
});
const response = await handleAssetRequest(
  new Request("https://assets.example/answer.txt"),
  manifest,
  storage,
);
assert(response);
assert.equal(response.status, 200);
assert.equal(await response.text(), "forty-two");
const etag = response.headers.get("etag");
assert(etag);
const unchanged = await handleAssetRequest(
  new Request("https://assets.example/answer.txt", {
    headers: { "if-none-match": etag },
  }),
  manifest,
  storage,
);
assert(unchanged);
assert.equal(unchanged.status, 304);
