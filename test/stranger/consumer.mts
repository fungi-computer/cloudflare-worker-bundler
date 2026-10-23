import {
  buildAssets,
  handleAssetRequest,
  type AssetManifest,
  type AssetStorage,
} from "@fungi.computer/cloudflare-worker-bundler/assets";

const built: { manifest: AssetManifest; storage: AssetStorage } =
  await buildAssets({ "/answer.txt": "forty-two" });
const response: Response | null = await handleAssetRequest(
  new Request("https://assets.example/answer.txt"),
  built.manifest,
  built.storage,
);
void response;
