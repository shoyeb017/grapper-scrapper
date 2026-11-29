// Read requests report failures to the workspace notice instead of looking like empty results.
export async function requestJson(url: string) {
  try {
    const response = await fetch(url);
    const data = await response.json();
    if (!response.ok) throw new Error(data.error ?? `Could not load data (${response.status}).`);
    return data;
  } catch (cause) {
    const error = cause instanceof Error ? cause : new Error("Could not load data. Check your connection and try again.");
    if (typeof window !== "undefined") window.dispatchEvent(new CustomEvent("grapper:request-error", { detail: error.message }));
    throw error;
  }
}
