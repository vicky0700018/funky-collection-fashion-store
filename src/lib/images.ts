const files = import.meta.glob("../assets/products/*.jpg", { eager: true, import: "default" }) as Record<string, string>;

export function resolveImg(src: string | undefined): string {
  if (!src) return "";
  if (src.startsWith("asset:")) return files[`../assets/products/${src.slice(6)}.jpg`] ?? "";
  return src;
}
export const assetKeys = Object.keys(files).map((k) => "asset:" + (k.split("/").pop() ?? "").replace(".jpg", ""));
