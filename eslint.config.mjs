import { FlatCompat } from "@eslint/eslintrc";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const compat = new FlatCompat({ baseDirectory: __dirname });

const eslintConfig = [
  ...compat.extends("next/core-web-vitals", "next/typescript"),
  {
    rules: {
      "react-hooks/exhaustive-deps": "error",
      "@next/next/no-html-link-for-pages": "error",
    },
  },
  {
    // Unified PostHog loader: browser globals + PostHog's compressed snippet.
    files: ["public/js/**/*.js"],
    languageOptions: {
      globals: {
        window: "readonly",
        document: "readonly",
        navigator: "readonly",
        MutationObserver: "readonly",
        setTimeout: "readonly",
        URL: "readonly",
        URLSearchParams: "readonly",
        self: "readonly",
      },
    },
    rules: {
      "@typescript-eslint/no-unused-expressions": "off",
      "no-unused-expressions": "off",
      "@typescript-eslint/no-unused-vars": ["error", { caughtErrors: "none" }],
    },
  },
  {
    ignores: [
      "node_modules/**",
      ".next/**",
      "out/**",
      "out-local/**",
      "out-pages/**",
      "tools/**",
      "scripts/**",
      "assets-hifi/**",
      "playwright-report/**",
      "test-results/**",
      ".lighthouseci/**",
    ],
  },
];

export default eslintConfig;