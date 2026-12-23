import { afterEach, describe, expect, it, vi } from "vitest";
import { buildIndexNowBody, indexNowKey, submitToIndexNow } from "./indexnow";

const KEY = "abc123def456";

afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});

describe("indexNowKey", () => {
  it("is off when unset or malformed", () => {
    vi.stubEnv("INDEXNOW_KEY", "");
    expect(indexNowKey()).toBeNull();
    vi.stubEnv("INDEXNOW_KEY", "short");
    expect(indexNowKey()).toBeNull();
    vi.stubEnv("INDEXNOW_KEY", KEY);
    expect(indexNowKey()).toBe(KEY);
  });
});

describe("buildIndexNowBody", () => {
  it("builds absolute, de-duplicated URLs with the key location", () => {
    expect(buildIndexNowBody("punjabi.example", ["/products/a", "/products/a", "/bn/products/a"], KEY)).toEqual({
      host: "punjabi.example",
      key: KEY,
      keyLocation: "https://punjabi.example/indexnow-key.txt",
      urlList: ["https://punjabi.example/products/a", "https://punjabi.example/bn/products/a"],
    });
  });

  it("skips dev hosts and empty lists", () => {
    expect(buildIndexNowBody("punjabi.localhost", ["/products/a"], KEY)).toBeNull();
    expect(buildIndexNowBody("localhost", ["/products/a"], KEY)).toBeNull();
    expect(buildIndexNowBody("punjabi.example", [], KEY)).toBeNull();
  });
});

describe("submitToIndexNow", () => {
  it("posts to IndexNow when a key is set", async () => {
    vi.stubEnv("INDEXNOW_KEY", KEY);
    const fetchMock = vi.fn().mockResolvedValue(new Response(null, { status: 200 }));
    vi.stubGlobal("fetch", fetchMock);
    await submitToIndexNow("punjabi.example", ["/products/a"]);
    expect(fetchMock).toHaveBeenCalledOnce();
    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe("https://api.indexnow.org/indexnow");
    expect(JSON.parse(init.body).urlList).toEqual(["https://punjabi.example/products/a"]);
  });

  it("does nothing without a key and never throws", async () => {
    vi.stubEnv("INDEXNOW_KEY", "");
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);
    await submitToIndexNow("punjabi.example", ["/products/a"]);
    expect(fetchMock).not.toHaveBeenCalled();

    vi.stubEnv("INDEXNOW_KEY", KEY);
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("offline")));
    vi.spyOn(console, "warn").mockImplementation(() => {});
    await expect(submitToIndexNow("punjabi.example", ["/products/a"])).resolves.toBeUndefined();
  });
});
