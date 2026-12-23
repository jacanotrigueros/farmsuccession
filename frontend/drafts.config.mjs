// @ts-check

/**
 * Unreviewed content is shown by the development server and by no build.
 *
 * The command decides, not `import.meta.env.DEV`: a build run with `NODE_ENV=development` sets that flag,
 * and it put every unreviewed comparison on its country's page.
 *
 * @returns {import("vite").Plugin}
 */
export function draftsOnlyInDevelopment() {
  return {
    name: "drafts-only-in-development",
    config: (_, { command }) => ({ define: { __SHOW_DRAFTS__: JSON.stringify(command === "serve") } }),
  };
}
