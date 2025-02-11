import globals from "globals";
import pluginJs from "@eslint/js";
import tseslint from "typescript-eslint";

module.exports = [
  {
    files: ["**/*.{js,mjs,cjs,ts,jsx,tsx}"],
    rules: {
      "no-unused-vars": "off", // Desactiva la regla global
      "@typescript-eslint/no-unused-vars": "error", // Activa la regla específica de TypeScript
    },
    languageOptions: {
      globals: { ...globals.browser, ...globals.node }, // Usa las configuraciones de globals para los entornos de navegador y Node.js
    },
  },
  // Configuración recomendada para JavaScript
  require("eslint-plugin-js").configs.recommended,
  // Configuración recomendada para TypeScript
  require("eslint-config-ts").configs.recommended,
];
