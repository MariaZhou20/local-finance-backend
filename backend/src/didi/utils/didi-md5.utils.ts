import { createHash } from "crypto";

export function getCurrentTimestamp(): number {
  return Math.floor(Date.now() / 1000);
}

export function generateMD5(input: string): string {
  return createHash("md5").update(input).digest("hex");
}

export function objectToQueryString(params: Record<string, string | number>): string {
  return Object.entries(params)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([key, value]) => `${key}=${value}`)
    .join("&");
}
