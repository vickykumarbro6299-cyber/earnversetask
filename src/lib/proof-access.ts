export type SamplePathAccess = {
  paths: string[];
  active: boolean;
  createdBy: string | null;
};

const allowedImageTypes = new Set([
  "image/avif",
  "image/gif",
  "image/jpeg",
  "image/png",
  "image/webp",
]);

const mimeByExtension: Record<string, string> = {
  avif: "image/avif",
  gif: "image/gif",
  jpeg: "image/jpeg",
  jpg: "image/jpeg",
  png: "image/png",
  webp: "image/webp",
};

export function isSafeProofPath(path: string) {
  if (
    !path ||
    path.length > 512 ||
    path.startsWith("/") ||
    path.includes("\\") ||
    /[\u0000-\u001f\u007f]/.test(path)
  ) {
    return false;
  }

  return path.split("/").every((segment) => segment.length > 0 && segment !== "." && segment !== "..");
}

export function canAccessProofPath(
  userId: string,
  isAdmin: boolean,
  path: string,
  samples: readonly SamplePathAccess[],
) {
  if (!isSafeProofPath(path)) return false;
  if (isAdmin || path.startsWith(`${userId}/`)) return true;

  const pathOwner = path.split("/")[0];
  return samples.some(
    (sample) =>
      sample.createdBy === pathOwner &&
      sample.paths.includes(path) &&
      (sample.active || sample.createdBy === userId),
  );
}

export function safeProofMimeType(contentType: string, path: string) {
  const normalizedType = contentType.trim().toLowerCase().split(";")[0] ?? "";
  if (normalizedType && normalizedType !== "application/octet-stream") {
    return allowedImageTypes.has(normalizedType) ? normalizedType : null;
  }

  const extension = path.split(".").pop()?.toLowerCase() ?? "";
  const fallbackType = mimeByExtension[extension];
  return fallbackType && allowedImageTypes.has(fallbackType) ? fallbackType : null;
}

export function proofDataUrl(bytes: Uint8Array, mimeType: string) {
  if (!allowedImageTypes.has(mimeType)) throw new Error("Unsupported proof image format");

  let binary = "";
  for (let offset = 0; offset < bytes.length; offset += 0x8000) {
    binary += String.fromCharCode(...bytes.subarray(offset, Math.min(offset + 0x8000, bytes.length)));
  }
  return `data:${mimeType};base64,${btoa(binary)}`;
}

export function canSettlePreviousWeekPayouts(isAdmin: boolean) {
  return isAdmin;
}