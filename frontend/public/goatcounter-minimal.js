// Pageview-only GoatCounter client, intentionally separate from the vendor's count.js.
// See frontend/ANALYTICS.md before enabling it without a consent banner.
(function () {
  "use strict";

  var script = document.querySelector('script[data-goatcounter][src="/goatcounter-minimal.js"]');
  if (!script) return;

  // Respect browser privacy signals without persisting an opt-out identifier.
  if (navigator.doNotTrack === "1" || navigator.globalPrivacyControl === true) return;

  var url = new URL(script.getAttribute("data-goatcounter"));
  url.searchParams.set("p", location.pathname); // Deliberately omit search and hash.
  url.searchParams.set("ns", "1"); // Do not create or correlate sessions.

  // The title comes from the static build, never reader input.
  var title = script.getAttribute("data-goatcounter-title");
  if (title) url.searchParams.set("t", title);

  // Official GoatCounter automation codes; send the visit and let the server classify it.
  var bot = 0;
  if (window.callPhantom || window._phantom || window.phantom) bot = 150;
  else if (window.__nightmare) bot = 151;
  else if (document.__selenium_unwrapped || document.__webdriver_evaluate || document.__driver_evaluate) bot = 152;
  else if (navigator.webdriver) bot = 153;
  if (bot) url.searchParams.set("b", String(bot));

  // Only the external origin, never a referring path, query string or fragment.
  try {
    var source = new URL(document.referrer);
    var sourceHost = source.hostname.replace(/^www\./, "").toLowerCase();
    var localHost = location.hostname.replace(/^www\./, "").toLowerCase();
    if ((source.protocol === "https:" || source.protocol === "http:") && sourceHost !== localHost) {
      url.searchParams.set("r", source.origin + "/");
    }
  } catch (_) {
    // A missing/invalid referrer is an ordinary direct visit.
  }

  // Request-scoped cache buster; not a visitor ID or a persistent value.
  url.searchParams.set("rnd", Math.random().toString(36).slice(2, 7));
  var address = url.href;

  if (typeof navigator.sendBeacon === "function" && navigator.sendBeacon(address)) return;

  // The official /count endpoint also accepts a GET request for a 1×1 GIF.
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
