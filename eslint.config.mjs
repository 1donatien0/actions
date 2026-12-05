import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";

const eslintConfig = defineConfig([
    ...nextVitals,
    {
        rules: {
            // Le contenu est rédigé en français : les apostrophes sont partout dans le texte JSX
            "react/no-unescaped-entities": "off"
        }
    },
    globalIgnores([".next/**", "out/**", "build/**"])
]);

export default eslintConfig;
