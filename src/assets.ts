/**
 * Asset serving without the esbuild/Sucrase bundler graph.
 *
 * Fungi fork addition: Workers that only serve prebuilt assets import this
 * entry so their bundle does not carry esbuild-wasm, Sucrase or TypeScript.
 */
export {
  handleAssetRequest,
  buildAssetManifest,
  buildAssets,
  createMemoryStorage
} from "./asset-handler";
export type {
  AssetConfig,
  AssetMetadata,
  AssetManifest,
  AssetStorage
} from "./asset-handler";
export { inferContentType, isTextContentType } from "./mime";
