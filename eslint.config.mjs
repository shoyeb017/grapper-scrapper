import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
export default defineConfig([
  ...nextVitals,
  // Existing request/state effects are intentional in this client-rendered workspace.
  { rules: { "react-hooks/set-state-in-effect": "warn", "react-hooks/exhaustive-deps": "warn", "react/no-unescaped-entities": "warn", "react-hooks/refs": "warn" } },
  // This server helper is not a React hook despite its historic name.
  { files: ["lib/map-session/manager.ts"], rules: { "react-hooks/rules-of-hooks": "off" } },
  globalIgnores([".next/**", "node_modules/**", "scaffold-tmp/**", ".data/**", "public/brand/**"]),
]);
