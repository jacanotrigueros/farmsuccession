// First-party GoatCounter pageview client; see frontend/ANALYTICS.md.
(function () {
  "use strict";

  var script = document.querySelector('script[data-goatcounter][src="/goatcounter-minimal.js"]');
  if (!script || navigator.doNotTrack === "1" || navigator.globalPrivacyControl === true) return;

  // Only the site's own search filters, and only values written as codes: an address can carry anything else,
  // such as an email address or an advertising click identifier, and none of it leaves the browser.
  var FILTERS = ["kind", "status", "openCalls", "scope", "profile", "territory", "country"];

  var url = new URL(script.getAttribute("data-goatcounter"));
  var here = new URL(location.href);
  var page = new URL(here.pathname, here.origin);
  FILTERS.forEach(function (name) {
    here.searchParams.getAll(name).forEach(function (value) {
      if (/^[A-Za-z0-9_/-]{1,60}$/.test(value)) page.searchParams.append(name, value);
    });
  });
  url.searchParams.set("p", page.pathname + page.search);
  url.searchParams.set("ns", "1");

  var title = document.querySelector('meta[property="og:title"]');
  if (title && title.content) url.searchParams.set("t", title.content);

  try {
    var source = new URL(document.referrer);
    var sourceHost = source.hostname.replace(/^www\./, "").toLowerCase();
    var localHost = page.hostname.replace(/^www\./, "").toLowerCase();
    if ((source.protocol === "https:" || source.protocol === "http:") && sourceHost !== localHost) {
      url.searchParams.set("r", source.origin);
    }
  } catch (_) {
    // Direct visits and invalid referrers have no source.
  }

  url.searchParams.set("rnd", Math.random().toString(36).slice(2, 7));
  var address = url.href;
  try {
    if (typeof navigator.sendBeacon === "function" && navigator.sendBeacon(address)) return;
  } catch (_) {
    // Fall back to the count pixel.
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
})();
