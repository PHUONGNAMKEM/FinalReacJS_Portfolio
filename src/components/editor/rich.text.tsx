import { useMemo } from "react";
import DOMPurify from "dompurify";
import "./fonts.scss";
import "./rich.text.scss";

// The server already filtered the text when it was saved. This is the second lock:
// the same short list of tags, checked again in the browser.
const OPTIONS = {
    ALLOWED_TAGS: [
        "p", "br", "h2", "h3", "h4", "strong", "em", "u", "s", "a", "ul", "ol", "li",
        "blockquote", "pre", "code", "hr", "img", "span",
    ],
    ALLOWED_ATTR: ["href", "target", "rel", "src", "alt", "width", "height", "loading", "class", "start", "style"],
    ALLOW_DATA_ATTR: false,
    ALLOW_ARIA_ATTR: false,
};

/** Text written in the editor */
const RichText = ({ html }: { html: string }) => {
    const clean = useMemo(() => DOMPurify.sanitize(html, OPTIONS), [html]);
    return <div className="rich-text" dangerouslySetInnerHTML={{ __html: clean }} />;
};

export default RichText;
