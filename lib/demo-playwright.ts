import { LOCAL_ONLY_MESSAGE } from "@/lib/runtime-mode";

// Bundlers substitute this module in demo builds; no browser runtime is shipped.
export const chromium = {
  async launch(): Promise<never> {
    throw new Error(LOCAL_ONLY_MESSAGE);
  },
};
