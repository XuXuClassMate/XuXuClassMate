import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    // `npm run build` renames out/ to dist/, so that is where the minified
    // bundles really live; linting them buried the real findings.
    "dist/**",
    // Local tool output, not source.
    ".astro/**",
    ".playwright-mcp/**",
  ]),
]);

export default eslintConfig;
