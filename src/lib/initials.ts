/**
 * "Jane Mary Doe" -> "JM". Returns null for empty/blank names,
 * so callers can fall back to an icon instead.
 */
export function getInitials(name: string | null | undefined): string | null {
  if (!name) return null;
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return null;
  return parts
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join("");
}
