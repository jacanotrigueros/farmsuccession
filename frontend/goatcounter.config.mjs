/** Optional GoatCounter endpoint; unset builds do not include analytics. */
/** @param {string | undefined} value */
export function parseGoatCounterEndpoint(value) {
  if (!value) return undefined;

  let url;
  try {
    url = new URL(value);
  } catch {
    throw new Error("GOATCOUNTER_ENDPOINT must be an HTTPS GoatCounter /count URL");
  }

  if (
    url.protocol !== "https:" ||
    !/^[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.goatcounter\.com$/u.test(url.hostname) ||
    url.pathname !== "/count" ||
    url.port ||
    url.username ||
    url.password ||
    url.search ||
    url.hash
  ) {
    throw new Error("GOATCOUNTER_ENDPOINT must be an HTTPS GoatCounter /count URL");
  }
  return url.href;
}

export const goatCounterEndpoint = parseGoatCounterEndpoint(process.env.PUBLIC_GOATCOUNTER_ENDPOINT);
