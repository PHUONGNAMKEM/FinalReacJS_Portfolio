import { Editor } from "@tiptap/react";
import { TextSelection } from "@tiptap/pm/state";

export type TCase = "upper" | "lower" | "title";

const CHANGE: Record<TCase, (text: string) => string> = {
    upper: text => text.toLocaleUpperCase("vi"),
    lower: text => text.toLocaleLowerCase("vi"),
    title: text => text.toLocaleLowerCase("vi").replace(/(^|[\s("'“‘-])(\p{L})/gu, (_, before, letter) => before + letter.toLocaleUpperCase("vi")),
};

/** Change the letters of the selected text, like "Aa" in Word. Bold, links and fonts stay as they are. */
export const changeCase = (editor: Editor, to: TCase) => editor.chain().focus().command(({ tr, state }) => {
    const { from, to: end, empty } = tr.selection;
    if (empty) return false;

    const parts: { start: number; stop: number; text: string; marks: typeof state.doc.marks }[] = [];
    tr.doc.nodesBetween(from, end, (node, position) => {
        if (!node.isText) return;
        const start = Math.max(from, position);
        const stop = Math.min(end, position + node.nodeSize);
        parts.push({ start, stop, text: CHANGE[to](node.text!.slice(start - position, stop - position)), marks: node.marks });
    });
    // From the end to the start, so the positions before stay right
    parts.reverse().forEach(({ start, stop, text, marks }) => tr.replaceWith(start, stop, state.schema.text(text, marks)));
    tr.setSelection(TextSelection.create(tr.doc, from, Math.min(tr.doc.content.size, end)));
    return true;
}).run();
