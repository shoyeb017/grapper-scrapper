import { Info } from "lucide-react";
import { isDemoMode, isDemoReadOnly } from "@/lib/runtime-mode";
import { isSupabaseConfigured } from "@/lib/supabase/server";

export function DemoNotice() {
  if (!isDemoMode) return null;
  const writable = !isDemoReadOnly;
  return (
    <aside className="ui-alert mb-6" role="status"><Info className="mt-0.5 h-4 w-4 text-muted" aria-hidden="true" /><div>
      <strong className="font-semibold">You are exploring the Grapper demo</strong>
      <p>{writable
        ? "Google Places searches are limited to 20 results per request. Browser scraping and website enrichment are available when running locally."
        : "Explore saved businesses, packs, maps and exports. Editing and new searches are disabled in this public demo. Full operation is available when running locally."}</p>
      {!isSupabaseConfigured() && <p className="mt-2 font-medium">Demo storage is not configured. Add Supabase credentials to display your saved data.</p>}
    </div></aside>
  );
}
