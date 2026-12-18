import { describe, expect, test } from "bun:test";
import {
  canAccessProofPath,
  canSettlePreviousWeekPayouts,
  isSafeProofPath,
  proofDataUrl,
  safeProofMimeType,
} from "./proof-access";

const owner = "9d6462e0-41bd-4e1b-97fd-5d06c043b82b";
const viewer = "233a66ad-5ea5-4c18-b748-cf6f0998c8f1";
const proofPath = `${owner}/proof.png`;
const samplePath = `${owner}/samples/task-sample.png`;

describe("proof image access", () => {
  test("an account can read files in its own folder", () => {
    expect(canAccessProofPath(owner, false, proofPath, [])).toBe(true);
  });

  test("another account cannot read a private proof", () => {
    expect(canAccessProofPath(viewer, false, proofPath, [])).toBe(false);
  });

  test("only an attached active sample can be shared with task viewers", () => {
    const attached = [{ paths: [samplePath], active: true, createdBy: owner }];
    expect(canAccessProofPath(viewer, false, samplePath, attached)).toBe(true);
    expect(canAccessProofPath(viewer, false, `${owner}/samples/not-attached.png`, attached)).toBe(false);
  });

  test("a creator can view their inactive task sample, but other users cannot", () => {
    const inactive = [{ paths: [samplePath], active: false, createdBy: owner }];
    expect(canAccessProofPath(owner, false, samplePath, inactive)).toBe(true);
    expect(canAccessProofPath(viewer, false, samplePath, inactive)).toBe(false);
  });

  test("administrators can read files, but unsafe paths are rejected", () => {
    expect(canAccessProofPath(viewer, true, proofPath, [])).toBe(true);
    expect(isSafeProofPath(`${viewer}/../${owner}/proof.png`)).toBe(false);
    expect(canAccessProofPath(viewer, true, `${viewer}/../secret.png`, [])).toBe(false);
  });

  test("proofs are returned as safe raster data URLs, not reusable storage links", () => {
    expect(safeProofMimeType("image/png", "proof.png")).toBe("image/png");
    expect(safeProofMimeType("image/svg+xml", "proof.svg")).toBeNull();
    expect(proofDataUrl(new Uint8Array([97, 98, 99]), "image/png")).toBe("data:image/png;base64,YWJj");
  });

  test("only administrators can trigger weekly leaderboard payouts", () => {
    expect(canSettlePreviousWeekPayouts(false)).toBe(false);
    expect(canSettlePreviousWeekPayouts(true)).toBe(true);
  });
});