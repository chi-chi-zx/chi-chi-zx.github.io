const pages = new Set(["/", "/index.html", "/publications.html"]);
const record = "INSERT INTO visitor_counts (country, views) VALUES (?1, 1) " +
  "ON CONFLICT (country) DO UPDATE SET views = views + 1";
const read = "SELECT country, views FROM visitor_counts ORDER BY views DESC, country";

const headers = {
  "Cache-Control": "private, no-store",
  "X-Content-Type-Options": "nosniff",
};

export default {
  async fetch(request, env, ctx) {
    if (request.method !== "GET" && request.method !== "HEAD") {
      return new Response("Method not allowed", {
        status: 405,
        headers: { ...headers, Allow: "GET, HEAD" },
      });
    }
    const { pathname } = new URL(request.url);
    if (pathname === "/api/visitors") {
      try {
        const { results } = await env.DB.prepare(read).all();
        return Response.json({ countries: results }, { headers });
      } catch {
        return Response.json({ error: "Visitor totals unavailable" }, { status: 503, headers });
      }
    }

    const asset = files[pathname === "/" ? "/index.html" : pathname];
    if (!asset || !Object.hasOwn(files, pathname === "/" ? "/index.html" : pathname)) {
      return new Response("Not found", { status: 404, headers });
    }
    const [type, data] = asset;
    if (request.method === "GET" && pages.has(pathname)) {
      const country = request.cf?.country;
      if (env.DB && /^[A-Z]{2}$/.test(country ?? "") && country !== "XX" && country !== "T1") {
        ctx.waitUntil(env.DB.prepare(record).bind(country).run().catch(() => {
          console.warn("Could not record a country-level page view");
        }));
      }
    }
    return new Response(request.method === "HEAD" ? null : Uint8Array.from(atob(data), c => c.charCodeAt(0)), {
      headers: {
        ...headers,
        "Content-Type": type,
        "Cache-Control": type.startsWith("text/html") ? headers["Cache-Control"] : "private, max-age=300",
      },
    });
  },
};
