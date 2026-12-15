import { IExperience } from "./types";

export const EXPERIENCES: IExperience[] = [
    {
        id: 1,
        title: { vi: "Thực tập sinh Fullstack", en: "Fullstack Developer Intern" },
        company: { vi: "TMA Solutions (Lab 6)", en: "TMA Solutions (Lab 6)" },
        duration: { vi: "Tháng 6/2025 - Tháng 9/2025", en: "Jun 2025 - Sep 2025" },
        details: {
            vi: [
                "Tự xây dựng Goal Track từ đầu: web app giúp đặt và theo dõi mục tiêu.",
                "Làm giao diện bằng React và TypeScript, có kéo thả công việc và giao diện tối.",
                "Viết REST API bằng Node.js, Express và Prisma, lưu dữ liệu trên MySQL.",
                "Viết báo cáo mỗi ngày và thuyết trình dự án cuối kỳ thực tập.",
            ],
            en: [
                "Built Goal Track from zero: a web app to set goals and follow them.",
                "Made the UI with React and TypeScript, with drag and drop and dark mode.",
                "Wrote the REST API with Node.js, Express and Prisma, on a MySQL database.",
                "Wrote a report every day and presented the project at the end.",
            ],
        },
        projectSlug: "goal-track",
    },
    {
        id: 2,
        title: { vi: "Lập trình viên Fullstack", en: "Fullstack Developer" },
        company: {
            vi: "Trường Đại học Công Thương TP. Hồ Chí Minh",
            en: "HCMC University of Industry and Trade",
        },
        duration: { vi: "Tháng 1/2024 - Hiện tại", en: "Jan 2024 - Present" },
    },
    {
        id: 3,
        title: { vi: "Thiết kế giao diện WordPress Flatsome", en: "Design Wordpress Flatsome UI" },
        company: { vi: "BMT Decor (freelancer)", en: "BMT Decor (freelancer)" },
        companyUrl: "https://congtythietkenoithat.vn/",
        duration: { vi: "Tháng 6/2024 - Tháng 10/2024", en: "Jun 2024 - Oct 2024" },
    },
    {
        id: 4,
        title: { vi: "Dự án tự làm", en: "Self Employed" },
        company: { vi: "Học kiến thức mới mỗi ngày", en: "Code and build something every day" },
        duration: { vi: "Tháng 6/2023 - Hiện tại", en: "Jun 2023 - Present" },
    },
]
