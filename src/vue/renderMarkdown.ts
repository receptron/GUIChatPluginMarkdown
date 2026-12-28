import DOMPurify from "dompurify";
import { marked, type MarkedOptions } from "marked";

// Without scripts, a style can still cover the host page and a form can still send a request as the user.
const FORBIDDEN_TAGS = ["style", "form"];

/** Markdown as HTML that is safe for `v-html`: marked passes HTML in the source through unchanged. */
export const renderMarkdown = (markdown: string, options: MarkedOptions = {}): string =>
  DOMPurify.sanitize(marked.parse(markdown, { ...options, async: false }), { FORBID_TAGS: FORBIDDEN_TAGS });
