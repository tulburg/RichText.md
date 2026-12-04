// The demo: `bun demo/serve.ts`, then open http://localhost:5173. Rebuilds the editor on each load.
const root = new URL("..", import.meta.url).pathname;
const port = Number(process.env.PORT ?? 5173);

Bun.serve({
  port,
  async fetch(req) {
    const path = new URL(req.url).pathname;
    if (path === "/" || path === "/index.html") return new Response(Bun.file(`${root}demo/index.html`));
    if (path === "/richtext.css") return new Response(Bun.file(`${root}richtext.css`));
    if (path === "/demo.js") {
      const out = await Bun.build({ entrypoints: [`${root}demo/demo.ts`], target: "browser", format: "esm" });
      if (!out.success) return new Response(out.logs.join("\n"), { status: 500 });
      return new Response(await out.outputs[0].text(), { headers: { "content-type": "text/javascript" } });
    }
    return new Response("Not found", { status: 404 });
  },
});
console.log(`RichText.md demo on http://localhost:${port}`);
