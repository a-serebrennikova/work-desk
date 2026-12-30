import js from "@eslint/js";
import { fileURLToPath } from "node:url";
import globals from "globals";
import vue from "eslint-plugin-vue";
import tseslint from "typescript-eslint";
import { defineConfig, globalIgnores } from "eslint/config";

const ROOT_DIR = fileURLToPath(new URL(".", import.meta.url));

export default defineConfig([
  globalIgnores(["dist/**", "coverage/**", "node_modules/**", "**/*.d.ts"]),
  {
    files: [
      "src/**/*.{ts,vue}",
      "vite.config.ts",
      "frontend/src/**/*.{ts,vue}",
      "frontend/vite.config.ts",
    ],
    extends: [
      js.configs.recommended,
      tseslint.configs.recommended,
      ...vue.configs["flat/essential"],
    ],
    languageOptions: {
      globals: {
        ...globals.browser,
        ...globals.node,
      },
      parserOptions: {
        parser: tseslint.parser,
        tsconfigRootDir: ROOT_DIR,
      },
    },
    rules: {
      "@typescript-eslint/no-unused-vars": [
        "error",
        {
          argsIgnorePattern: "^_",
          caughtErrorsIgnorePattern: "^_",
          varsIgnorePattern: "^_",
        },
      ],
      "@typescript-eslint/no-explicit-any": "error",
      "vue/multi-word-component-names": [
        "error",
        {
          ignores: ["Main", "Projects"],
        },
      ],
    },
  },
]);
