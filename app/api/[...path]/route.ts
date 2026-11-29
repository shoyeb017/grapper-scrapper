import { NextResponse } from "next/server";
import { isDemoMode, isDemoReadOnly, LOCAL_ONLY_MESSAGE } from "@/lib/runtime-mode";
import { isSupabaseConfigured } from "@/lib/supabase/server";

// One deployment entry point. Existing /api/... URLs and handler logic are preserved.
export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 300;

type Context = { params: Promise<{ path: string[] }> };
type Handler = (req: Request, ctx: { params: Promise<{ id: string }> }) => Promise<Response>;
const routes = [
  { segments: ["businesses", "[id]", "contacts"], methods: ["GET", "POST", "DELETE", "PATCH"], load: () => import("@/lib/api-handlers/businesses/[id]/contacts/route") },
  { segments: ["businesses", "[id]", "socials"], methods: ["POST", "DELETE"], load: () => import("@/lib/api-handlers/businesses/[id]/socials/route") },
  { segments: ["jobs", "[id]", "more"], methods: ["POST"], load: () => import("@/lib/api-handlers/jobs/[id]/more/route") },
  { segments: ["admin", "reset"], methods: ["GET", "DELETE"], load: () => import("@/lib/api-handlers/admin/reset/route") },
  { segments: ["businesses", "delete"], methods: ["POST"], load: () => import("@/lib/api-handlers/businesses/delete/route") },
  { segments: ["enrich", "packs"], methods: ["POST"], load: () => import("@/lib/api-handlers/enrich/packs/route") },
  { segments: ["enrich", "stream"], methods: ["POST"], load: () => import("@/lib/api-handlers/enrich/stream/route") },
  { segments: ["export", "packs"], methods: ["POST"], load: () => import("@/lib/api-handlers/export/packs/route") },
  { segments: ["map-session", "frame"], methods: ["GET"], load: () => import("@/lib/api-handlers/map-session/frame/route") },
  { segments: ["map-session", "interact"], methods: ["POST"], load: () => import("@/lib/api-handlers/map-session/interact/route") },
  { segments: ["map-session", "results"], methods: ["GET"], load: () => import("@/lib/api-handlers/map-session/results/route") },
  { segments: ["map-session", "scrape"], methods: ["POST"], load: () => import("@/lib/api-handlers/map-session/scrape/route") },
  { segments: ["search", "stream"], methods: ["GET"], load: () => import("@/lib/api-handlers/search/stream/route") },
  { segments: ["settings", "export-columns"], methods: ["GET", "PUT"], load: () => import("@/lib/api-handlers/settings/export-columns/route") },
  { segments: ["businesses", "[id]"], methods: ["GET", "DELETE", "PATCH"], load: () => import("@/lib/api-handlers/businesses/[id]/route") },
  { segments: ["jobs", "[id]"], methods: ["GET", "DELETE"], load: () => import("@/lib/api-handlers/jobs/[id]/route") },
  { segments: ["saved-searches", "[id]"], methods: ["DELETE"], load: () => import("@/lib/api-handlers/saved-searches/[id]/route") },
  { segments: ["audit"], methods: ["GET", "DELETE"], load: () => import("@/lib/api-handlers/audit/route") },
  { segments: ["businesses"], methods: ["GET"], load: () => import("@/lib/api-handlers/businesses/route") },
  { segments: ["enrich"], methods: ["POST"], load: () => import("@/lib/api-handlers/enrich/route") },
  { segments: ["export"], methods: ["POST", "GET"], load: () => import("@/lib/api-handlers/export/route") },
  { segments: ["geocode"], methods: ["GET"], load: () => import("@/lib/api-handlers/geocode/route") },
  { segments: ["health"], methods: ["GET"], load: () => import("@/lib/api-handlers/health/route") },
  { segments: ["jobs"], methods: ["GET"], load: () => import("@/lib/api-handlers/jobs/route") },
  { segments: ["map-session"], methods: ["GET", "POST", "DELETE"], load: () => import("@/lib/api-handlers/map-session/route") },
  { segments: ["saved-searches"], methods: ["GET", "POST"], load: () => import("@/lib/api-handlers/saved-searches/route") },
  { segments: ["search"], methods: ["POST"], load: () => import("@/lib/api-handlers/search/route") },
];

function unavailable(message: string, status = 403) {
  return NextResponse.json({ error: message, code: "DEMO_LIMIT" }, { status });
}

async function dispatch(req: Request, ctx: Context): Promise<Response> {
  const { path } = await ctx.params;
  const route = routes.find((r) => r.segments.length === path.length &&
    r.segments.every((s, i) => s.startsWith("[") || s === path[i]));
  if (!route) return NextResponse.json({ error: "Not found" }, { status: 404 });
  const method = req.method === "HEAD" ? "GET" : req.method;
  if (!route.methods.includes(method)) return NextResponse.json({ error: "Method not allowed" }, {
    status: 405, headers: { Allow: [...route.methods, ...(route.methods.includes("GET") ? ["HEAD"] : [])].join(", ") },
  });
  if (isDemoMode) {
    if (path[0] === "map-session" || path[0] === "enrich" || (path[0] === "jobs" && path[2] === "more")) {
      return unavailable(LOCAL_ONLY_MESSAGE);
    }
    if (path[0] === "admin" && method !== "GET") return unavailable("Data reset is disabled in the demo.");
    if (method !== "GET" && path[0] !== "export" && isDemoReadOnly) {
      return unavailable("This demo is read-only. Run the app locally to edit data or start searches.");
    }
    if (path[0] === "search" && isDemoReadOnly) {
      return unavailable("New searches are disabled in this read-only demo. Run the app locally to scrape.");
    }
    if (!["health", "geocode"].includes(path[0]) && !isSupabaseConfigured()) {
      return unavailable("Demo storage is not configured. Add Supabase credentials in Vercel and redeploy.", 503);
    }
  }
  try {
    const handlers = await route.load();
    const handler = (handlers as unknown as Record<string, Handler>)[method];
    const idIndex = route.segments.indexOf("[id]");
    const result = await handler(req, { params: Promise.resolve({ id: idIndex < 0 ? "" : path[idIndex] }) });
    return req.method === "HEAD" ? new Response(null, { status: result.status, headers: result.headers }) : result;
  } catch (error) {
    console.error("API request failed", error);
    return NextResponse.json({ error: "The request failed. Check the server logs for details." }, { status: 500 });
  }
}

export { dispatch as GET, dispatch as POST, dispatch as PATCH, dispatch as DELETE, dispatch as PUT, dispatch as HEAD };
