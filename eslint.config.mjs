import js from "@eslint/js";
import globals from "globals";
import pluginReact from "eslint-plugin-react";
import { defineConfig } from "eslint/config";
import reactHooksPlugin from "eslint-plugin-react-hooks";
export default defineConfig([
  {
    files: ["**/*.{js,mjs,cjs,jsx}"],
    plugins: {},
    extends: [reactHooksPlugin.configs.flat.recommended],
    languageOptions: { globals: globals.browser },
  },
  pluginReact.configs.flat.recommended,
]);
