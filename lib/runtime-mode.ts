// Next config supplies the same build-time value to server and browser bundles.
export const isDemoMode = process.env.NEXT_PUBLIC_APP_RUNTIME_MODE === "demo";
export const DEMO_RESULT_LIMIT = 20;
export const LOCAL_ONLY_MESSAGE = "Available in local full mode. This demo does not run browser scraping or website enrichment.";

export const isDemoReadOnly = isDemoMode && process.env.NEXT_PUBLIC_DEMO_ALLOW_WRITES !== "true";
