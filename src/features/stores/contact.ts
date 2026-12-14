import type { IStoreContact } from "./types";

/**
 * Every phone number a store lists: the `phones` list plus the older single
 * `phone` field, blanks dropped, duplicates removed. The footers and the
 * floating call button all read this, so they always show the same numbers.
 */
export function getStorePhones(
  contact: Partial<Pick<IStoreContact, "phone" | "phones">> | null | undefined
): string[] {
  const all = [...(contact?.phones ?? []), contact?.phone ?? ""]
    .map((p) => p.trim())
    .filter(Boolean);
  return [...new Set(all)];
}
