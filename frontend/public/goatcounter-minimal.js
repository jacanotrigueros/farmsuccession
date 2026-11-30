// First-party GoatCounter client: pageviews and bounded search statistics.
// See frontend/ANALYTICS.md before enabling it without a consent banner.
(function () {
  "use strict";

  var script = document.querySelector('script[data-goatcounter][src="/goatcounter-minimal.js"]');
  if (!script) return;
  if (navigator.doNotTrack === "1" || navigator.globalPrivacyControl === true) return;

  // Unknown paths may contain personal data even without a query string.
  // Only independently reviewed public paths are admitted beyond the origin.
  var publicReferrers = new Set(["https://www.dvs-gap-netzwerk.de/service/unsere-publikationen/newsletter-landaktuell/"]);

  function referrer() {
    try {
      var source = new URL(document.referrer);
      var sourceHost = source.hostname.replace(/^www\./, "").toLowerCase();
      var localHost = location.hostname.replace(/^www\./, "").toLowerCase();
      if ((source.protocol !== "https:" && source.protocol !== "http:") || sourceHost === localHost) return;
      var publicPath = source.origin + source.pathname;
      return publicReferrers.has(publicPath) ? publicPath : source.origin + "/";
    } catch (_) {
      // A missing/invalid referrer is an ordinary direct visit.
    }
  }

  function send(path, title, event) {
    // Recheck privacy signals for events after the initial pageview.
    if (navigator.doNotTrack === "1" || navigator.globalPrivacyControl === true) return;
    var url = new URL(script.getAttribute("data-goatcounter"));
    url.searchParams.set("p", path);
    url.searchParams.set("ns", "1");
    if (title) url.searchParams.set("t", title);
    if (event) url.searchParams.set("e", "1");
    else {
      var source = referrer();
      if (source) url.searchParams.set("r", source);
    }
    // Request-scoped cache buster, not a visitor identifier.
    url.searchParams.set("rnd", Math.random().toString(36).slice(2, 7));
    var address = url.href;

    try {
      if (typeof navigator.sendBeacon === "function" && navigator.sendBeacon(address)) return;
    } catch (_) {
      // Analytics failure must not affect the page.
    }
    var pixel = document.createElement("img");
    pixel.src = address;
    pixel.alt = "";
    pixel.style.position = "absolute";
    pixel.style.width = "1px";
    pixel.style.height = "1px";
    pixel.style.opacity = "0";
    pixel.setAttribute("aria-hidden", "true");
    pixel.onload = pixel.onerror = function () {
      pixel.remove();
    };
    document.body.appendChild(pixel);
  }

  var title = document.querySelector('meta[property="og:title"]');
  send(location.pathname, title && title.content, false);

  // The rendered catalogue supplies the allowlist. Never accept arbitrary URL
  // parameters, translated labels, search terms or combinations of filters.
  var form = document.querySelector("[data-search]");
  if (!form) return;
  var options;
  try {
    options = JSON.parse(form.dataset.labels).options;
  } catch (_) {
    return;
  }
  var facets = ["kind", "status", "openCalls", "scope", "profile", "territory", "country"];
  var sent = new Set();
  function count(code) {
    if (sent.has(code)) return;
    sent.add(code);
    send("/search-statistics/" + code, "Search: " + code, true);
  }
  document.addEventListener("farm-search-statistics", function (event) {
    try {
      var detail = event.detail;
      if (!detail || typeof detail.empty !== "boolean") return;
      count("used");
      if (detail.empty) count("no-results");
      for (var facet of facets) {
        var values = detail.selected && Object.hasOwn(detail.selected, facet) && detail.selected[facet];
        if (!Array.isArray(values)) continue;
        for (var value of values) {
          if (typeof value !== "string" || !options[facet] || !Object.hasOwn(options[facet], value)) continue;
          count("filter/" + facet + "/" + value);
        }
      }
    } catch (_) {
      // Statistics must never interrupt the search interface.
    }
  });
})();
