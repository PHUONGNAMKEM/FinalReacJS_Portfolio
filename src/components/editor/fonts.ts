interface IFontGroup {
    /** Key in admin.json, under "editor" */
    label: string;
    fonts: { name: string; value: string }[];
}

const group = (label: string, fallback: string, names: string[]) =>
    names.map(name => ({ label, name, value: `${name}, ${fallback}` }));

const FONTS = [
    // in fonts.scss: everybody sees these fonts
    ...group("webFonts", "sans-serif", ["Be Vietnam Pro", "Inter", "Roboto", "Montserrat", "Poppins"]),
    ...group("webFonts", "serif", ["Lora", "Merriweather", "Playfair Display"]),
    ...group("webFonts", "cursive", ["Dancing Script"]),
    ...group("webFonts", "monospace", ["JetBrains Mono"]),
    // on the computer of the reader; a phone may show a similar one
    ...group("systemFonts", "sans-serif", ["Arial", "Verdana", "Tahoma"]),
    ...group("systemFonts", "serif", ["Georgia", "Times New Roman"]),
    ...group("systemFonts", "monospace", ["Courier New"]),
];

export const FONT_GROUPS: IFontGroup[] = [...new Set(FONTS.map(font => font.label))]
    .map(label => ({ label, fonts: FONTS.filter(font => font.label === label) }));
