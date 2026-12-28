import DOMPurify from "dompurify";
import { marked, type MarkedOptions } from "marked";

/** Markdown as HTML that is safe for `v-html`: marked passes HTML in the source through unchanged. */
export const renderMarkdown = (markdown: string, options: MarkedOptions = {}): string =>
  DOMPurify.sanitize(marked.parse(markdown, { ...options, async: false }));
