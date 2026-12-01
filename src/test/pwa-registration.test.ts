import { describe, expect, it } from "vitest";

import { shouldRegisterAppServiceWorker } from "@/lib/pwa-registration";

describe("app service worker registration", () => {
  it("does not register a web service worker inside the native Android shell", () => {
    expect(shouldRegisterAppServiceWorker({
      native: true,
      production: true,
      embedded: false,
      preview: false,
      disabled: false,
    })).toBe(false);
  });

  it("keeps production web installs eligible for offline support", () => {
    expect(shouldRegisterAppServiceWorker({
      native: false,
      production: true,
      embedded: false,
      preview: false,
      disabled: false,
    })).toBe(true);
  });
});