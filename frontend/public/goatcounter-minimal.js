// First-party GoatCounter pageview client; see frontend/ANALYTICS.md.
(function () {
  "use strict";

  var script = document.querySelector('script[data-goatcounter][src="/goatcounter-minimal.js"]');
  if (!script || navigator.doNotTrack === "1" || navigator.globalPrivacyControl === true) return;

  // The report form can carry the same search text under "looking".
  function removeSearchText(url) {
    url.searchParams.delete("q");
    url.searchParams.delete("looking");
    url.hash = "";
    return url;
  }

  var url = new URL(script.getAttribute("data-goatcounter"));
  var page = removeSearchText(new URL(location.href));
  url.searchParams.set("p", page.pathname + page.search);
  url.searchParams.set("ns", "1");

  var title = document.querySelector('meta[property="og:title"]');
  if (title && title.content) url.searchParams.set("t", title.content);

  try {
    var source = new URL(document.referrer);
    var sourceHost = source.hostname.replace(/^www\./, "").toLowerCase();
    var localHost = page.hostname.replace(/^www\./, "").toLowerCase();
    if ((source.protocol === "https:" || source.protocol === "http:") && sourceHost !== localHost) {
      source.username = "";
      source.password = "";
      url.searchParams.set("r", removeSearchText(source).href);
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
