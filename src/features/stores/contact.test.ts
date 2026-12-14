import { describe, expect, it } from "vitest";
import { getStorePhones } from "./contact";

describe("getStorePhones", () => {
  it("uses the phones list when the single phone field is empty", () => {
    expect(getStorePhones({ phone: "", phones: ["+8801810349346"] })).toEqual(["+8801810349346"]);
  });

  it("falls back to the single phone field", () => {
    expect(getStorePhones({ phone: "+8801700000000" })).toEqual(["+8801700000000"]);
  });

  it("drops blanks and duplicates, keeping list order first", () => {
    expect(
      getStorePhones({ phone: " +8801 ", phones: ["+8802", "", "+8801", "  "] })
    ).toEqual(["+8802", "+8801"]);
  });

  it("returns nothing for a missing contact", () => {
    expect(getStorePhones(undefined)).toEqual([]);
  });
});
