import { defineConfig } from "vite";

const clientOnlyModules = [
  "react-router/dist/development/index.mjs",
  "react-router/dist/development/dom-export.mjs",
  "lucide-react/dist/esm/context.mjs",
  "lucide-react/dist/esm/Icon.mjs",
];

export default defineConfig({
  plugins: [
    {
      name: "remove-client-only-dependency-directives",
      apply: "build",
      enforce: "pre",
      transform(code, id) {
        const normalizedId = id.replace(/\\/g, "/");
        const isTargetModule = clientOnlyModules.some((modulePath) =>
          normalizedId.includes(`/node_modules/${modulePath}`),
        );

        if (!isTargetModule || !/^["']use client["'];?\s*$/m.test(code)) {
          return null;
        }

        // These RSC markers have no meaning in this client-only application.
        return code.replace(/^["']use client["'];?\r?\n/m, "");
      },
    },
  ],
});
