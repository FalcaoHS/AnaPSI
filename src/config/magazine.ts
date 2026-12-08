import { editorialPreview } from "./preview";
import { getCollection, type CollectionEntry } from "astro:content";

export function magazineArticles() {
  return getCollection(
    "reflexoes",
    ({ data }) =>
      editorialPreview ||
      (data.approved &&
        !data.demo &&
        data.reviewedAt !== null &&
        data.publishedAt !== null &&
        data.publishedAt <= new Date()),
  );
}

export function readingMinutes(entry: CollectionEntry<"reflexoes">) {
  const words = (entry.body || entry.data.description)
    .replace(/\{\/\*[\s\S]*?\*\/\}|^import .*|<[^>]+>/gm, "")
    .trim()
    .split(/\s+/);
  return Math.max(1, Math.ceil(words.length / 200));
}
