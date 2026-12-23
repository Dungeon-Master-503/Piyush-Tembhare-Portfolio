/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * Allows only safe http/https URLs for external anchors to prevent javascript: or data: links.
 */
export function safeExternalUrl(raw?: string | null): string {
  if (typeof raw !== "string") return "#";
  const trimmed = raw.trim();
  if (!trimmed) return "#";
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === "https:" || parsed.protocol === "http:") {
      return parsed.toString();
    }
    return "#";
  } catch {
    return "#";
  }
}

export function isValidHttpUrl(raw?: string | null): boolean {
  if (typeof raw !== "string") return false;
  const trimmed = raw.trim();
  if (!trimmed) return false;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
}
