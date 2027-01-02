/**
 * The answer to "can I apply now?" on a record page.
 *
 * The rule below is pure, and it runs three times over the same inputs: when the page is built, in the
 * tests, and in the reader's browser. The build can only answer for the day it runs, and a static page
 * stays published after a documented opening or closing date has passed — so the block is answered again
 * for the reader's own day, from the dates the sources gave. Nothing is re-consulted, and the date the
 * call was checked never moves: it is printed beside the answer, because that is what the answer rests on.
 *
 * Only documented dates are used. Past a documented closing date the answer is no. Inside the documented
 * period of a call last seen as open or upcoming, the answer is "open according to the dates published",
 * which is a claim about the source and not about the counter at the other end. A call that should have
 * opened but publishes no closing date cannot be confirmed, and says so.
 *
 * A record that is operating and documents no call gets no block at all: how to reach it is on the page,
 * and inventing a yes or a no there would claim more than the sources show.
 */

/** @typedef {"open"|"openByDates"|"upcoming"|"closed"|"deadlinePassed"|"shouldBeOpen"|"noDates"|"announced"|"historical"|"unconfirmed"} ApplyKey */

/** How certain each answer is, which is what the icon and the border say without words. */
export const APPLY_TONE = {
  open: "unsure",
  openByDates: "yes",
  upcoming: "wait",
  closed: "no",
  deadlinePassed: "no",
  shouldBeOpen: "unsure",
  noDates: "unsure",
  announced: "no",
  historical: "no",
  unconfirmed: "unsure",
};

/**
 * Where an answer stands among the answers of one record: a period a reader can apply through comes first,
 * then one that is about to open, then one whose dates nobody published, then the closed ones, then a
 * record that does not operate. Ties keep the order of the file (decisions/042, amending 029).
 */
export const APPLY_RANK = {
  open: 0,
  openByDates: 0,
  upcoming: 1,
  shouldBeOpen: 1,
  noDates: 2,
  unconfirmed: 2,
  closed: 3,
  deadlinePassed: 3,
  announced: 4,
  historical: 4,
};

/**
 * @param {{ state: string, opens?: string, closes?: string } | undefined} call one documented application period
 * @param {string} status the record's own status
 * @param {string} today an ISO day
 * @returns {ApplyKey | undefined} nothing for an operating record with no documented call
 */
export function applyKey(call, status, today) {
  if (call) {
    const { state, opens, closes } = call;
    if (state === "CLOSED") return "closed";
    if (state === "NOT_PUBLISHED") return "noDates";
    if (closes && closes < today) return "deadlinePassed";
    if (state === "OPEN") {
      if (opens && opens > today) return "upcoming";
      return closes ? "openByDates" : "open";
    }
    if (opens && opens <= today) return closes ? "openByDates" : "shouldBeOpen";
    return "upcoming";
  }
  if (status === "ANNOUNCED_NOT_OPERATING") return "announced";
  if (status === "HISTORICAL") return "historical";
  if (status === "UNKNOWN") return "unconfirmed";
  return undefined;
}

/**
 * A calendar-relative answer can become stale in static HTML. Print its documented date instead;
 * the browser replaces it with the shared day-specific answer when JavaScript runs.
 * @param {{ opens?: string, closes?: string } | undefined} call
 * @param {ApplyKey | undefined} key
 * @returns {{ label: "opens" | "closes", date: string } | undefined}
 */
export function staticAnswerDate(call, key) {
  if (key === "upcoming" && call?.opens) return { label: "opens", date: call.opens };
  if (key === "openByDates" && call?.closes) return { label: "closes", date: call.closes };
  return undefined;
}

/** The same evidence accompanies a documented period on its record and in search results.
 * @param {import("../../src/types/snapshot.ts").Resource} resource
 */
export function documentedPeriods(resource) {
  return (resource.calls ?? []).map((call) => {
    return { call, checked: call.consultedOn };
  });
}

/**
 * @param {{ call: { name: string, state: string, opens?: string, closes?: string }, checked: string }[]} periods
 * @param {string} today
 */
export function rankedPeriods(periods, today) {
  return periods
    .flatMap((period) => {
      const key = applyKey(period.call, "", today);
      return key ? [{ ...period, key }] : [];
    })
    .toSorted((a, b) => APPLY_RANK[a.key] - APPLY_RANK[b.key]);
}

/**
 * Whether every period an operating record documented had already ended when its source was read, so that
 * "Active resource" alone would read as a yes. Judged on the reading date, never on the reader's day.
 * @param {string} status
 * @param {{ call: { state: string, opens?: string, closes?: string }, checked: string }[]} periods
 * @returns {boolean}
 */
export function noKnownCall(status, periods) {
  return (
    status === "ACTIVE" &&
    periods.length > 0 &&
    periods.every(({ call, checked }) => {
      const key = applyKey(call, status, checked);
      return key !== undefined && APPLY_TONE[key] === "no";
    })
  );
}

/**
 * The calls a record leads with on a day: those open, else those about to open, else the last to close.
 * One whose period nobody published never leads. Parallel calls all stay.
 * @template {{ state: string, opens?: string, closes?: string }} Call
 * @param {Call[]} calls
 * @param {string} today
 * @returns {Call[]}
 */
export function leadingCalls(calls, today) {
  const ranked = calls
    .filter((call) => call.state !== "NOT_PUBLISHED")
    .flatMap((call) => {
      const key = applyKey(call, "", today);
      return key ? [{ call, rank: APPLY_RANK[key] }] : [];
    });
  const rank = Math.min(...ranked.map((entry) => entry.rank));
  const best = ranked
    .filter((entry) => entry.rank === rank)
    .map(({ call }) => call)
    .toSorted((a, b) => (b.closes ?? "").localeCompare(a.closes ?? ""));
  return rank === APPLY_RANK.closed ? best.filter((call) => call.closes === best[0]?.closes) : best;
}

/**
 * Which line of a list says where a call stands. An open call without a closing date, and the closing day itself,
 * whose hour the page does not know, keep the documented dates without an open padlock.
 * @param {{ state: string, opens?: string, closes?: string }} call
 * @param {string} today
 * @returns {"open" | "upcoming" | "closed" | "dates"}
 */
export function lineFor(call, today) {
  const key = applyKey(call, "", today);
  if (key === "closed" || key === "deadlinePassed") return "closed";
  if (key === "openByDates" && call.closes !== today) return "open";
  return key === "upcoming" && call.opens ? "upcoming" : "dates";
}

/** The reader's own calendar day, which is what the documented dates are compared against. */
export function localToday(now = new Date()) {
  /** @param {number} number */
  const pad = (number) => String(number).padStart(2, "0");
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
}

/** Re-evaluate a long-lived tab at local midnight and when it becomes visible again.
 * @param {() => void} refresh
 */
export function onLocalDayChange(refresh) {
  let day = localToday();
  /** @type {ReturnType<typeof setTimeout> | undefined} */
  let timer;
  const update = () => {
    clearTimeout(timer);
    const now = new Date();
    const next = localToday(now);
    if (next !== day) {
      day = next;
      refresh();
    }
    const midnight = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
    timer = setTimeout(update, midnight.getTime() - now.getTime());
  };
  document.addEventListener("visibilitychange", update);
  window.addEventListener("pageshow", update);
  update();
}

// Every named period carries its own call and answers. Refresh each one independently; nothing is
// hidden, and the open periods move first on the reader's day as they did on the build's (decisions/042).
function refreshAnswers() {
  const today = localToday();
  /** @type {Map<Element, { block: HTMLElement, rank: number, position: number }[]>} */
  const groups = new Map();
  for (const [position, block] of document.querySelectorAll("section.apply[data-apply-answers]").entries()) {
    if (!(block instanceof HTMLElement)) continue;
    const call = block.dataset.applyCall ? JSON.parse(block.dataset.applyCall) : undefined;
    const key = applyKey(call, block.dataset.applyStatus ?? "", today);
    const answer = key && JSON.parse(block.dataset.applyAnswers ?? "{}")[key];
    const text = block.querySelector("[data-apply-text]");
    const detail = block.querySelector("[data-apply-detail]");
    if (!answer || !text || !(detail instanceof HTMLElement)) continue;
    block.dataset.tone = APPLY_TONE[key];
    text.textContent = answer.text;
    detail.textContent = answer.detail ?? "";
    detail.hidden = !answer.detail;
    const parent = block.parentElement;
    if (parent) groups.set(parent, [...(groups.get(parent) ?? []), { block, rank: APPLY_RANK[key], position }]);
  }
  for (const [parent, blocks] of groups) {
    if (blocks.length < 2) continue;
    const ordered = blocks.toSorted((a, b) => a.rank - b.rank || a.position - b.position);
    if (ordered.some((entry, index) => entry !== blocks[index])) parent.append(...ordered.map(({ block }) => block));
  }
}

// The headline figures and dates follow the call that leads on the reader's day. Every call's own are on the page
// already: this only chooses which show, and the others stay in the list of periods.
function refreshLeading() {
  const today = localToday();
  for (const block of document.querySelectorAll("[data-lead]")) {
    if (!(block instanceof HTMLElement)) continue;
    /** @type {{ id: string, state: string, opens?: string, closes?: string }[]} */
    const calls = JSON.parse(block.dataset.lead ?? "[]");
    const leading = new Set(leadingCalls(calls, today).map(({ id }) => id));
    for (const item of block.querySelectorAll("[data-lead-call]")) {
      if (item instanceof HTMLElement) item.hidden = !leading.has(item.dataset.leadCall ?? "");
    }
    if (block.hasAttribute("data-lead-section")) block.hidden = !block.querySelector("li:not([hidden])");
  }
}

function refreshLines() {
  const today = localToday();
  for (const line of document.querySelectorAll("[data-call-line]")) {
    if (!(line instanceof HTMLElement)) continue;
    const shown = lineFor(JSON.parse(line.dataset.callLine ?? "{}"), today);
    for (const option of line.querySelectorAll("[data-when]")) {
      if (option instanceof HTMLElement) option.hidden = option.dataset.when !== shown;
    }
  }
}

// The link to open calls leads to the search filtered by the same rule, so it shows only when that has a result.
function refreshOpenLinks() {
  const today = localToday();
  for (const link of document.querySelectorAll("[data-open-calls]")) {
    if (!(link instanceof HTMLElement)) continue;
    /** @type {{ state: string, opens?: string, closes?: string }[]} */
    const calls = JSON.parse(link.dataset.openCalls ?? "[]");
    link.hidden = !calls.some((call) => applyKey(call, "", today) === "openByDates");
  }
}

// A listed deadline that has passed on the reader's day leaves the list, and an emptied list says so.
function refreshDeadlines() {
  const today = localToday();
  for (const view of document.querySelectorAll("[data-deadlines]")) {
    for (const row of view.querySelectorAll("[data-deadline]")) {
      if (row instanceof HTMLElement) row.hidden = (row.dataset.deadline ?? "") < today;
    }
    for (const group of view.querySelectorAll("[data-deadline-group]")) {
      if (group instanceof HTMLElement) group.hidden = !group.querySelector("[data-deadline]:not([hidden])");
    }
    const left = view.querySelector("[data-deadline]:not([hidden])") !== null;
    const notice = view.querySelector("[data-deadlines-notice]");
    const empty = view.querySelector("[data-deadlines-empty]");
    if (notice instanceof HTMLElement) notice.hidden = !left;
    if (empty instanceof HTMLElement) empty.hidden = left;
  }
}

function refresh() {
  refreshDeadlines();
  refreshAnswers();
  refreshLeading();
  refreshLines();
  refreshOpenLinks();
}

if (
  typeof document !== "undefined" &&
  document.querySelector("section.apply[data-apply-answers], [data-lead], [data-call-line], [data-open-calls], [data-deadline]")
) {
  refresh();
  onLocalDayChange(refresh);
}
