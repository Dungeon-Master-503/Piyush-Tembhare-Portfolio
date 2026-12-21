/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * Allows only safe http/https URLs for external anchors to prevent javascript: or data: links.
 */
export function safeExternalUrl(raw: string): string {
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

export function isValidHttpUrl(raw: string): boolean {
  try {
    const parsed = new URL(raw.trim());
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
}
