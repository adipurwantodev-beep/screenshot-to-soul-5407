import { registerSW } from "virtual:pwa-register";

const DELEGATED_PREVIEW_HOSTNAME = "";

function isLovablePreview(hostname: string): boolean {
  const firstLabel = hostname.split(".")[0] ?? "";
  const previewLabel = /^(?:id-preview|preview)(?:-[a-z0-9]+)?--.+$/i.test(firstLabel);
  const supportedPreviewDomain = /(?:^|\.)(?:lovable\.app|gpt-eng\.com|gptengineer\.run)$/i.test(hostname);
  const projectDevHost = /^project--.+-dev\.(?:lovable\.app|gpt-eng\.com|gptengineer\.run)$/i.test(hostname);
  const brandedPreviewHost = hostname === "lovableproject.com" || hostname.endsWith(".lovableproject.com") ||
    hostname === "lovableproject-dev.com" || hostname.endsWith(".lovableproject-dev.com") ||
    hostname === "beta.lovable.dev" || hostname.endsWith(".beta.lovable.dev");
  return (previewLabel && supportedPreviewDomain) || projectDevHost || brandedPreviewHost ||
    hostname === DELEGATED_PREVIEW_HOSTNAME;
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
  const blocked = !import.meta.env.PROD || window.self !== window.top || isLovablePreview(hostname) ||
    new URLSearchParams(window.location.search).get("sw") === "off";

  if (blocked) {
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