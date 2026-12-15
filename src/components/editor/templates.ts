import { Localized } from "@/content/types";

interface ITemplate {
    name: Localized;
    html: Localized;
}

const block = (title: string, hint: string) => `<h2>${title}</h2><p>${hint}</p>`;
const list = (title: string, ...items: string[]) =>
    `<h2>${title}</h2><ul>${items.map(item => `<li><p>${item}</p></li>`).join("")}</ul>`;

/** Ready-made headings: insert one, then replace the text after each heading */
export const TEMPLATES: ITemplate[] = [
    {
        name: { vi: "Bài về dự án", en: "Project post" },
        html: {
            vi: [
                block("Tổng quan", "Dự án này làm gì, dành cho ai?"),
                block("Vai trò của mình", "Mình phụ trách phần nào?"),
                list("Tech stack", "Frontend: ", "Backend: ", "Database: "),
                list("Link", "Demo: ", "GitHub: "),
                list("Đã làm được gì", "Việc 1", "Việc 2"),
                list("Bài học", "Bài học 1", "Bài học 2"),
                block("Ảnh chụp", "Chèn ảnh ở đây."),
            ].join(""),
            en: [
                block("Overview", "What does this project do, and who is it for?"),
                block("My role", "Which part did I work on?"),
                list("Tech stack", "Frontend: ", "Backend: ", "Database: "),
                list("Links", "Demo: ", "GitHub: "),
                list("What it can do", "Feature 1", "Feature 2"),
                list("What I learned", "Lesson 1", "Lesson 2"),
                block("Screenshots", "Add pictures here."),
            ].join(""),
        },
    },
    {
        name: { vi: "Hướng dẫn công nghệ", en: "Tech guide" },
        html: {
            vi: [
                block("Vấn đề", "Mình gặp vấn đề gì?"),
                block("Cách làm", "Giải thích từng bước."),
                "<pre><code>// code ở đây</code></pre>",
                block("Kết quả", "Sau khi làm xong thì thế nào?"),
                list("Ghi nhớ", "Ý 1", "Ý 2"),
            ].join(""),
            en: [
                block("The problem", "What was the problem?"),
                block("How to do it", "Explain it step by step."),
                "<pre><code>// code here</code></pre>",
                block("Result", "What changed after that?"),
                list("Remember", "Point 1", "Point 2"),
            ].join(""),
        },
    },
    {
        name: { vi: "Giới thiệu, đánh giá", en: "Review" },
        html: {
            vi: [
                block("Đây là gì?", "Giới thiệu ngắn."),
                list("Điểm mình thích", "Ý 1", "Ý 2"),
                list("Điểm chưa tốt", "Ý 1"),
                block("Có nên thử không?", "Ý kiến của mình."),
            ].join(""),
            en: [
                block("What is it?", "A short introduction."),
                list("What I like", "Point 1", "Point 2"),
                list("What could be better", "Point 1"),
                block("Should you try it?", "My opinion."),
            ].join(""),
        },
    },
];
