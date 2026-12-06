import { defineConfig, globalIgnores } from "eslint/config";
import js from "@eslint/js";
import nextPlugin from "@next/eslint-plugin-next";
import tseslint from "typescript-eslint";
import reactHooks from "eslint-plugin-react-hooks";
export default defineConfig([
  { files: ["**/*.{ts,tsx}"], extends: [js.configs.recommended, ...tseslint.configs.recommended], plugins: { "@next/next": nextPlugin, "react-hooks": reactHooks }, rules: { ...nextPlugin.configs.recommended.rules, ...nextPlugin.configs["core-web-vitals"].rules, ...reactHooks.configs.recommended.rules } },
  globalIgnores([".next/**", ".agents/**", ".npm-cache/**", "artifacts/**", "next-env.d.ts", "test-results/**", "playwright-report/**"]),
]);
