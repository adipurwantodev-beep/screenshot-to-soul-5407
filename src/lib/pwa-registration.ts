/// <reference types="vite-plugin-pwa/client" />

import { registerSW } from "virtual:pwa-register";
import { Capacitor } from "@capacitor/core";

function isLovablePreview(hostname: string): boolean {
  const firstLabel = hostname.split(".")[0] ?? "";
  const previewLabel = /^(?:id-preview|preview)(?:-[a-z0-9]+)?--.+$/i.test(firstLabel);
  const supportedPreviewDomain = /(?:^|\.)(?:lovable\.app|gpt-eng\.com|gptengineer\.run)$/i.test(hostname);
  const projectDevHost = /^project--.+-dev\.(?:lovable\.app|gpt-eng\.com|gptengineer\.run)$/i.test(hostname);
  const brandedPreviewHost = hostname === "lovableproject.com" || hostname.endsWith(".lovableproject.com") ||
    hostname === "lovableproject-dev.com" || hostname.endsWith(".lovableproject-dev.com") ||
    hostname === "beta.lovable.dev" || hostname.endsWith(".beta.lovable.dev");
  return (previewLabel && supportedPreviewDomain) || projectDevHost || brandedPreviewHost;
}

type ServiceWorkerEnvironment = {
  native: boolean;
  production: boolean;
  embedded: boolean;
  preview: boolean;
  disabled: boolean;
};

export function shouldRegisterAppServiceWorker(environment: ServiceWorkerEnvironment): boolean {
  return !environment.native && environment.production && !environment.embedded && !environment.preview &&
    !environment.disabled;
}

async function unregisterAppWorkers(): Promise<void> {
  if (!("serviceWorker" in navigator)) return;
  try {
    const registrations = await navigator.serviceWorker.getRegistrations();
    const matching = registrations.filter((registration) => {
      const workers = [registration.active, registration.waiting, registration.installing];
      return workers.some((worker) => {
        if (!worker) return false;
        try {
          const workerUrl = new URL(worker.scriptURL);
          return workerUrl.origin === window.location.origin && workerUrl.pathname === "/sw.js";
        } catch {
          return false;
        }
      });
    });
    await Promise.allSettled(matching.map((registration) => registration.unregister()));
  } catch {
    // Service-worker cleanup is best-effort in browsers that restrict registration access.
  }
}

export async function registerAppServiceWorker(): Promise<void> {
  const hostname = window.location.hostname.toLowerCase();
  const allowed = shouldRegisterAppServiceWorker({
    native: Capacitor.isNativePlatform(),
    production: import.meta.env.PROD,
    embedded: window.self !== window.top,
    preview: isLovablePreview(hostname),
    disabled: new URLSearchParams(window.location.search).get("sw") === "off",
  });

  if (!allowed) {
    await unregisterAppWorkers();
    return;
  }

  registerSW({
    immediate: true,
    onRegisteredSW: (_scriptUrl, registration) => {
      if (!registration || !("caches" in window)) return;
      void (async () => {
        const cache = await window.caches.open(`workbox-runtime-${registration.scope}`);
        if (!(await cache.match(window.location.pathname))) {
          await cache.add(window.location.pathname);
        }
      })().catch(() => undefined);
    },
  });
}