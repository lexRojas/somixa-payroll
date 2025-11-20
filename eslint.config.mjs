import globals from "globals";
import pluginJs from "@eslint/js";
import tseslint from "typescript-eslint";

/** @type {import('eslint').Linter.Config[]} */
export default [
  {
    files: ["**/*.{js,mjs,cjs,ts,jsx,tsx}"],

    rules: {
      "no-unused-vars": "off", // Desactivar la regla global de "no-unused-vars"
      "@typescript-eslint/no-unused-vars": "off", // Desactivar la regla de "no-unused-vars" para TypeScript
    },
  },
  { languageOptions: { globals: { ...globals.browser, ...globals.node } } },
  pluginJs.configs.recommended,
  ...tseslint.configs.recommended,
];
