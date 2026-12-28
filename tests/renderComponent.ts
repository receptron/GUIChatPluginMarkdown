import { fileURLToPath } from "node:url";
import { JSDOM } from "jsdom";
import { createServer } from "vite";

const ROOT = fileURLToPath(new URL("..", import.meta.url));

/** Renders a component from its source and returns the elements that it produces. */
export const renderComponent = async (file: string, props: Record<string, unknown>): Promise<DocumentFragment> => {
  // DOMPurify binds to the window that exists when it is first imported.
  if (!("window" in globalThis)) Object.assign(globalThis, { window: new JSDOM("").window });
  const server = await createServer({
    root: ROOT,
    logLevel: "error",
    appType: "custom",
    server: { middlewareMode: true, hmr: false, ws: false },
    optimizeDeps: { noDiscovery: true },
  });
  try {
    const { default: component } = await server.ssrLoadModule(file);
    const { createSSRApp } = await import("vue");
    const { renderToString } = await import("vue/server-renderer");
    return JSDOM.fragment(await renderToString(createSSRApp(component, props)));
  } finally {
    await server.close();
  }
};
