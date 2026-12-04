// First-party GoatCounter pageview client; see frontend/ANALYTICS.md.
(function () {
  "use strict";

  var script = document.querySelector('script[data-goatcounter][src="/goatcounter-minimal.js"]');
  if (!script || navigator.doNotTrack === "1" || navigator.globalPrivacyControl === true) return;

  var endpoint = script.getAttribute("data-goatcounter");
  var title = document.querySelector('meta[property="og:title"]');
  var pathname = location.pathname;
  var boxes = document.querySelectorAll("[data-search] input[type=checkbox][name]");

  // Read only pairs offered by this search form, in form order. Free text, invalid values and
  // duplicate parameters never affect the counted address.
  function filteredPage() {
    var query = new URL(location.href).searchParams;
    var filters = new URLSearchParams();
    boxes.forEach(function (box) {
      if (query.getAll(box.name).includes(box.value)) filters.append(box.name, box.value);
    });
    var search = filters.toString();
    return search ? pathname + "?" + search : pathname;
  }

  function externalReferrer() {
    try {
      var source = new URL(document.referrer);
      var sourceHost = source.hostname.replace(/^www\./, "").toLowerCase();
      var localHost = location.hostname.replace(/^www\./, "").toLowerCase();
      if ((source.protocol === "https:" || source.protocol === "http:") && sourceHost !== localHost) {
        return source.origin;
      }
    } catch (_) {
      // Direct visits and invalid referrers have no source.
    }
  }

  function count(page, referrer) {
    var url = new URL(endpoint);
    url.searchParams.set("p", page);
    url.searchParams.set("ns", "1");
    if (title && title.content) url.searchParams.set("t", title.content);
    if (referrer) url.searchParams.set("r", referrer);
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
  }

  var currentPage = filteredPage();
  var countedPage = currentPage;
  count(currentPage, externalReferrer());
  if (!boxes.length) return;

  var timer;
  function flush() {
    clearTimeout(timer);
    if (currentPage === pathname || currentPage === countedPage) return;
    countedPage = currentPage;
    count(currentPage);
  }

  document.addEventListener("searchchange", function () {
    var page = filteredPage();
    if (page === currentPage) return;
    currentPage = page;
    clearTimeout(timer);
    if (page !== pathname && page !== countedPage) timer = setTimeout(flush, 3000);
  });
  window.addEventListener("pagehide", flush);
})();
