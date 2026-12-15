/**
 * What a page says, cut into the pieces the weekly watch can show: the passage that now stands where a
 * quote used to, and the dated or priced lines that were not there a week ago.
 *
 * It only proposes what to look at. Nothing here decides whether a quote is on a page; `check.ts` does.
 */
import { createHash } from "node:crypto";

import type { NormalizedDocument } from "./document.ts";

const CHROME = /<(script|style|noscript|nav|header|footer|svg|select)\b[^>]*>[\s\S]*?<\/\1>/giu;
const BLOCK = /<\/?(?:p|li|div|tr|h[1-6]|br|section|article|table|ul|ol|dt|dd|blockquote)\b[^>]*>/giu;
/** Longer than this and a block is prose to be read sentence by sentence. */
const LONG = 320;

/** The page's text in blocks of about a sentence, without navigation, header or footer. */
export function blocksOf(document: NormalizedDocument): string[] {
  const text = document.raw
    .replaceAll(CHROME, " ")
    .replaceAll(BLOCK, "\u0001")
    .replaceAll(/<[^>]*>/gu, " ");
  return text
    .split("\u0001")
    .flatMap((block) => (block.length > LONG ? block.split(/(?<=[.;!?])\s+(?=\p{Lu})/u) : [block]))
    .map((block) => block.replaceAll(/\s+/gu, " ").trim().slice(0, 600))
    .filter((block) => block !== "");
}

const words = (text: string): string[] => text.toLocaleLowerCase("en").match(/[\p{L}\p{N}]+/gu) ?? [];

/** Under this share of the quote's words, a block is another subject and showing it would mislead. */
const SIMILAR = 0.45;

/** The block that shares most of the quote's words, or null when none shares enough to be the same passage. */
export function nearestPassage(quote: string, blocks: readonly string[]): string | null {
  const wanted = new Set(words(quote));
  if (wanted.size < 3) return null;
  let best: { block: string; score: number } | null = null;
  for (const block of blocks) {
    const found = new Set(words(block));
    const shared = [...wanted].filter((word) => found.has(word)).length;
    // Recall of the quote first; a long block containing every word by chance is worth a little less.
    const score = shared / wanted.size - Math.min(found.size / (wanted.size * 40), 0.2);
    if (score >= SIMILAR && (best === null || score > best.score)) best = { block, score };
  }
  return best?.block ?? null;
}

/** A year, a numeric date or an amount: what a new call, a new deadline or a new rate carries. */
const SIGNAL = /\b20[2-4]\d\b|\b\d{1,2}[./]\d{1,2}[./]\d{2,4}\b|€|\bEUR\b|\d\s?%/u;
const DOCUMENT_LINK = /href=["']([^"'#]+\.(?:pdf|docx?|xlsx?|odt))["']/giu;

/** The lines a later reading is compared by: dated or priced blocks, and linked documents. */
export function signalsOf(document: NormalizedDocument): string[] {
  const lines = blocksOf(document).filter((block) => block.length >= 25 && SIGNAL.test(block));
  const links = [...document.raw.matchAll(DOCUMENT_LINK)].map((match) => `documento: ${match[1] ?? ""}`);
  return [...new Set([...lines, ...links])].slice(0, 300);
}

export const fingerprint = (text: string): string => createHash("sha256").update(text).digest("hex").slice(0, 12);
