const publicSite = location.origin === "https://chi-chi-zx.github.io";
const visitorsApi = publicSite ? "https://zhixiang-visitor-api.cameradirect-9721.chatgpt.site/" : new URL(".", document.baseURI);
const mapContainer = document.getElementById("visitor-world");
const status = document.getElementById("visitor-status");
const countryList = document.getElementById("visitor-countries");
const formatNumber = new Intl.NumberFormat("en");
const regionNames = new Intl.DisplayNames(["en"], { type: "region" });

async function showVisitorMap() {
  if (!/^https?:$/.test(location.protocol)) return;

  const summary = await fetch(new URL("api/visitors", visitorsApi), { headers: { Accept: "application/json" } });
  if (!summary.ok) throw new Error("Could not load visitor totals.");
  const { countries } = await summary.json();
  if (!countries.length) {
    status.textContent = "No country-level page views recorded yet.";
    return;
  }

  const views = new Map(countries.map(({ country, views }) => [country, views]));
  const highest = Math.max(...views.values());
  const total = [...views.values()].reduce((sum, count) => sum + count, 0);
  status.textContent = `${formatNumber.format(total)} recorded page ${total === 1 ? "view" : "views"} across ${views.size} ${views.size === 1 ? "country or region" : "countries and regions"}.`;
  for (const { country, views: count } of countries.slice(0, 6)) {
    const item = document.createElement("li");
    item.textContent = `${regionNames.of(country)} · ${formatNumber.format(count)}`;
    countryList.append(item);
  }

  const shapeResponse = await fetch("visitor-world.svg");
  if (!shapeResponse.ok) return;
  // This asset is generated locally from public-domain Natural Earth boundaries.
  const map = new DOMParser().parseFromString(await shapeResponse.text(), "image/svg+xml").documentElement;
  if (map.localName !== "svg") return;
  for (const shape of map.querySelectorAll("path[data-country]")) {
    const count = views.get(shape.dataset.country);
    if (!count) continue;
    const lightness = 43 - Math.round(16 * Math.sqrt(count / highest));
    shape.setAttribute("fill", `hsl(155 32% ${lightness}%)`);
    const label = shape.querySelector("title");
    label.textContent += ` · ${formatNumber.format(count)} page ${count === 1 ? "view" : "views"}`;
  }
  mapContainer.replaceChildren(map);
}

async function loadVisitorStats() {
  if (!/^https?:$/.test(location.protocol)) return;
  if (publicSite) {
    try {
      await fetch(new URL("api/visit", visitorsApi), {
        method: "POST",
        credentials: "omit",
        keepalive: true,
        signal: AbortSignal.timeout(5000),
      });
    } catch {
      // A failed count should never prevent the page from displaying.
    }
  }
  if (mapContainer) await showVisitorMap();
}

loadVisitorStats().catch(() => {
  if (status) status.textContent = "Visitor totals are currently unavailable.";
});
