import { IProject, Localized } from "./types";

const TYPE_WEBSITE: Localized = { vi: "Dự án hoàn chỉnh", en: "Finished Website Project" };
const TYPE_MINI: Localized = { vi: "Dự án Mini", en: "Mini Project" };
const TYPE_UI: Localized = { vi: "Giao diện", en: "UI" };

const image = (slug: string, name: string) => `/images/projects/${slug}/${name}.webp`;

/** Newest first */
export const PROJECTS: IProject[] = [
    {
        slug: "goal-track",
        type: TYPE_WEBSITE,
        title: { vi: "Goal Track - Quản lý mục tiêu", en: "Goal Track" },
        summary: {
            vi: "Web app giúp đặt mục tiêu, chia nhỏ thành công việc và theo dõi tiến độ. Mình làm dự án này khi thực tập tại TMA Solutions.",
            en: "A web app to set goals, split them into small tasks and follow the progress. I built it during my internship at TMA Solutions.",
        },
        thumb: image("goal-track", "thumb"),
        cover: image("goal-track", "cover"),
        role: {
            vi: "Fullstack, tự làm toàn bộ: giao diện, API, database và deploy.",
            en: "Fullstack. I did everything myself: UI, API, database and deployment.",
        },
        period: { vi: "Bắt đầu tháng 7/2025, nâng cấp và deploy tháng 12/2026", en: "Started Jul 2025, improved and deployed Dec 2026" },
        techStack: ["React", "TypeScript", "Ant Design", "Tailwind CSS", "dnd-kit", "Node.js", "Express", "Prisma", "MySQL", "Cloudinary", "nginx", "GitHub Actions"],
        overview: {
            vi: [
                "Đầu năm ai cũng đặt mục tiêu, nhưng thường chỉ là vài gạch đầu dòng rồi quên. Goal Track giúp biến mục tiêu thành kế hoạch rõ ràng, có hạn chót và tiến độ.",
                "Mỗi mục tiêu có một bảng riêng. Bạn tạo các cột, thêm công việc và kéo thả chúng giữa các cột. Tiến độ tự cập nhật khi bạn làm xong việc.",
            ],
            en: [
                "Many people set goals at the start of the year. Most of the time, they are only a few lines on paper, and we forget them. Goal Track turns a goal into a clear plan with a deadline and progress.",
                "Every goal has its own board. You can create columns, add tasks and drag them from one column to another. The progress changes when you finish a task.",
            ],
        },
        features: {
            vi: [
                "Tạo, sửa, xoá mục tiêu, có hạn chót và phần trăm hoàn thành.",
                "Bảng công việc kéo thả giữa các cột.",
                "Nhãn màu riêng cho từng người dùng, bộ lọc và lưu mục tiêu.",
                "Mẫu mục tiêu có sẵn để bắt đầu nhanh.",
                "Trang thống kê, giao diện sáng/tối, tiếng Anh và tiếng Việt.",
                "Đăng nhập bằng JWT. Mỗi người chỉ xem và sửa được dữ liệu của mình.",
                "Push code là tự động deploy lên VPS. Nếu bản mới lỗi, server tự quay về bản cũ.",
            ],
            en: [
                "Create, edit and delete goals, with a deadline and a progress bar.",
                "A task board with drag and drop between columns.",
                "Private color labels for each user, filters and saved goals.",
                "Ready-made goal templates for a quick start.",
                "Analytics page, light and dark mode, English and Vietnamese.",
                "Login with JWT. Users can only see and change their own data.",
                "New code is deployed to my VPS after every push. If the new version fails, the server goes back to the old one.",
            ],
        },
        lessons: {
            vi: [
                "Phải kiểm tra chủ sở hữu ở backend, không chỉ ẩn nút ở giao diện. Trước đó người dùng A có thể sửa nhãn của người dùng B.",
                "Bấm nhanh hai lần có thể gửi hai request. API bật/tắt cần chạy đúng dù bị gọi lại nhiều lần.",
                "Nén ảnh ngay trên trình duyệt trước khi tải lên giúp ảnh nhẹ hơn nhiều.",
                "Windows không phân biệt chữ hoa/thường trong tên bảng, còn Linux thì có. Chạy được trên máy mình chưa chắc chạy được trên server.",
            ],
            en: [
                "The backend must check who owns the data. Hiding a button in the UI is not enough. Before the fix, user A could edit the labels of user B.",
                "A fast double click can send two requests. An on/off API must still work when it is called again.",
                "Making images smaller in the browser before the upload saves a lot of space.",
                "Table names are not case-sensitive on Windows, but they are on Linux. Code that works on my computer may not work on the server.",
            ],
        },
        gallery: [
            { src: image("goal-track", "04"), alt: { vi: "Danh sách mục tiêu (bản đầu tiên, 2025)", en: "Goal list (first version, 2025)" } },
            { src: image("goal-track", "01"), alt: { vi: "Kéo thả công việc giữa các cột (bản đầu tiên, 2025)", en: "Drag and drop between columns (first version, 2025)" } },
            { src: image("goal-track", "02"), alt: { vi: "Sửa mục tiêu và đổi ảnh nền (bản đầu tiên, 2025)", en: "Edit a goal and change its picture (first version, 2025)" } },
            { src: image("goal-track", "03"), alt: { vi: "Giao diện tối (bản đầu tiên, 2025)", en: "Dark mode (first version, 2025)" } },
        ],
        github: [
            { label: "Frontend", url: "https://github.com/PHUONGNAMKEM/ProjectGoal" },
            { label: "Backend", url: "https://github.com/PHUONGNAMKEM/BackEndNodeJS" },
        ],
        demoLink: "https://goal.frontend.ifanit.io.vn/",
        demoAccount: {
            username: "demo",
            password: "goaltrack-demo",
            note: {
                vi: "Đây là tài khoản dùng chung với dữ liệu mẫu. Bạn cứ thêm, sửa, kéo thả thoải mái. Khi không còn ai dùng khoảng 30 phút, dữ liệu sẽ tự trở về như cũ.",
                en: "This is a shared account with sample data. Feel free to add, edit and drag things around. The data goes back to how it was after about 30 minutes without visitors.",
            },
        },
    },
    {
        slug: "hrm-admin",
        type: TYPE_WEBSITE,
        title: { vi: "Website Quản Lý Nhân Sự", en: "HRM Admin" },
        summary: {
            vi: "Hệ thống quản lý nhân sự: nhân viên, hợp đồng, chấm công, lương, đào tạo và thông báo theo thời gian thực.",
            en: "A human resource system: employees, contracts, attendance, salary, training and real-time notifications.",
        },
        thumb: image("hrm-admin", "thumb"),
        cover: image("hrm-admin", "cover"),
        role: {
            vi: "Frontend và deploy. Backend C# do bạn cùng nhóm viết.",
            en: "Frontend and deployment. My teammates wrote the C# backend.",
        },
        period: { vi: "Từ tháng 10/2025", en: "Since Oct 2025" },
        techStack: ["React", "TypeScript", "Ant Design", "Material UI", "Zustand", "SignalR", "Tailwind CSS", "ASP.NET Core", "SQL Server", "Docker", "nginx", "GitHub Actions"],
        overview: {
            vi: [
                "Đây là trang quản trị cho phòng nhân sự. HR có thể quản lý nhân viên, phòng ban, hợp đồng, ca làm, yêu cầu nghỉ phép, tăng ca, lương và khoá đào tạo ở cùng một nơi.",
                "Mình làm phần giao diện và đưa cả hệ thống lên server. Dữ liệu trên bản demo là dữ liệu mẫu của một công ty phần mềm khoảng 50 người.",
            ],
            en: [
                "This is an admin website for an HR team. They can manage employees, departments, contracts, work shifts, leave requests, overtime, salary and training in one place.",
                "I built the UI and put the whole system on a server. The demo uses sample data from a software company with about 50 people.",
            ],
        },
        features: {
            vi: [
                "Quản lý nhân viên, phòng ban, chức vụ và hợp đồng.",
                "Lịch làm việc, chấm công, tăng ca, yêu cầu và duyệt yêu cầu.",
                "Bảng lương, thưởng phạt, khoá học và câu hỏi kiểm tra.",
                "Trang tổng quan với biểu đồ và báo cáo.",
                "Bảng tự cập nhật theo thời gian thực bằng SignalR.",
                "3 giao diện màu và 2 ngôn ngữ.",
                "Deploy frontend lên Vercel, backend lên VPS với HTTPS, sao lưu hằng đêm và CI/CD.",
            ],
            en: [
                "Manage employees, departments, positions and contracts.",
                "Work schedules, attendance, overtime, requests and approvals.",
                "Salary tables, rewards and penalties, courses and test questions.",
                "A dashboard with charts and reports.",
                "Tables update in real time with SignalR.",
                "3 color themes and 2 languages.",
                "Frontend on Vercel, backend on a VPS with HTTPS, nightly backups and CI/CD.",
            ],
        },
        lessons: {
            vi: [
                "Khi dùng realtime, một dòng mới có thể đến hai lần: từ API và từ SignalR. Cần kiểm tra id trước khi thêm vào bảng.",
                "Nút lưu cần hiện trạng thái đang gửi và khoá lại, nếu không người dùng sẽ bấm nhiều lần.",
                "Biến môi trường của Vite được gắn lúc build. Đổi địa chỉ API xong phải build lại.",
            ],
            en: [
                "With real-time data, a new row can arrive twice: from the API and from SignalR. I have to check the id before I add it to the table.",
                "A save button needs a loading state and must be locked while it sends. If not, people click it many times.",
                "Vite reads environment variables at build time. After I change the API address, I have to build again.",
            ],
        },
        gallery: [
            { src: image("hrm-admin", "01"), alt: { vi: "Trang đăng nhập", en: "Login page" } },
        ],
        github: [
            { label: "Frontend", url: "https://github.com/PHUONGNAMKEM/FrontEndAdmin" },
            { label: "Backend", url: "https://github.com/PHUONGNAMKEM/BackEndAdmin" },
        ],
        demoLink: "https://hrm.frontend.ifanit.io.vn/",
        demoAccount: {
            username: "demo_hr",
            password: "HrmDemo@2026",
            note: {
                vi: "Công ty và nhân viên trong này đều là dữ liệu mẫu, không phải người thật. Tài khoản chỉ để xem, không thêm, sửa hay xoá được.",
                en: "The company and its employees are sample data, not real people. This account can only look around: it cannot add, edit or delete anything.",
            },
        },
    },
    {
        slug: "bookstore",
        type: TYPE_WEBSITE,
        title: { vi: "Website Bán Sách", en: "Bookstore Website" },
        summary: {
            vi: "Website bán sách làm theo nhóm bằng ASP.NET MVC, có giỏ hàng, đặt hàng, trang quản trị và gợi ý sách liên quan.",
            en: "A team project with ASP.NET MVC. It has a cart, orders, an admin area and suggestions for related books.",
        },
        thumb: image("bookstore", "thumb"),
        cover: image("bookstore", "cover"),
        role: {
            vi: "Dự án nhóm, chia đều theo chức năng. Mình làm cả giao diện và C#, ví dụ phần sản phẩm, giỏ hàng và cập nhật bằng AJAX không cần tải lại trang.",
            en: "Team project, with the features shared between us. I worked on both the UI and C#, such as products, the cart and AJAX updates without a page reload.",
        },
        period: { vi: "Tháng 3/2025 - Tháng 6/2025", en: "Mar 2025 - Jun 2025" },
        techStack: ["C#", "ASP.NET MVC", "Entity Framework", "ASP.NET Identity", "SQL Server", "JavaScript", "jQuery AJAX", "Gemini API", "Cypress"],
        overview: {
            vi: [
                "Người dùng có thể tìm sách, xem chi tiết, thêm vào giỏ, đặt hàng và xem lại lịch sử đơn hàng. Người quản trị quản lý sách, đơn hàng, người dùng, nhà cung cấp và phiếu nhập.",
                "Trang chi tiết gợi ý sách liên quan bằng thuật toán Apriori, dựa trên những cuốn thường được mua cùng nhau.",
            ],
            en: [
                "Users can search for books, read the details, add them to the cart, place an order and see their order history. Admins manage books, orders, users, suppliers and stock imports.",
                "The detail page suggests related books with the Apriori algorithm. It looks for books that people often buy together.",
            ],
        },
        features: {
            vi: [
                "Đăng ký, đăng nhập và phân quyền bằng ASP.NET Identity.",
                "Thêm vào giỏ bằng AJAX, không cần tải lại trang.",
                "Đặt hàng, xem lịch sử và huỷ đơn.",
                "Bình luận, đánh giá sách và gợi ý sách liên quan.",
                "Trợ lý AI trả lời câu hỏi về sách bằng tiếng Việt hoặc tiếng Anh. Trợ lý tra kho sách của cửa hàng qua Gemini API rồi gợi ý, kèm giá và nút thêm vào giỏ.",
                "Trang quản trị và test tự động bằng Cypress.",
            ],
            en: [
                "Sign up, login and roles with ASP.NET Identity.",
                "Add to cart with AJAX, without a page reload.",
                "Place an order, see the history and cancel an order.",
                "Book ratings, comments and related book suggestions.",
                "An AI assistant that answers questions about books in Vietnamese or English. It searches the store's catalogue through the Gemini API and suggests books with prices and an add-to-cart button.",
                "An admin area and automatic tests with Cypress.",
            ],
        },
        gallery: [],
        github: [{ label: "GitHub", url: "https://github.com/PHUONGNAMKEM/BookstoreBasic" }],
        demoLink: "https://bookstorebasic.ifanit.io.vn/",
    },
    {
        slug: "coffee-shop",
        type: TYPE_WEBSITE,
        title: { vi: "Website Bán Cà Phê", en: "Coffee Shop Website" },
        summary: {
            vi: "Website bán cà phê làm theo nhóm bằng ASP.NET MVC và SQL Server, có giỏ hàng, đặt hàng và trang quản lý.",
            en: "A team project with ASP.NET MVC and SQL Server. It has a cart, orders and management pages.",
        },
        thumb: image("coffee-shop", "thumb"),
        cover: image("coffee-shop", "cover"),
        role: {
            vi: "Dự án nhóm, chia đều theo chức năng. Mình làm cả giao diện và C#, ví dụ phần sản phẩm, giỏ hàng và cập nhật bằng AJAX không cần tải lại trang.",
            en: "Team project, with the features shared between us. I worked on both the UI and C#, such as products, the cart and AJAX updates without a page reload.",
        },
        period: { vi: "Tháng 11/2024 - Tháng 12/2024", en: "Nov 2024 - Dec 2024" },
        techStack: ["C#", "ASP.NET MVC", "LINQ to SQL", "SQL Server", "JavaScript", "jQuery AJAX", "Bootstrap", "Open-Meteo API"],
        overview: {
            vi: [
                "Khách hàng xem thực đơn, tìm sản phẩm, thêm vào giỏ và đặt hàng. Người quản lý có các trang thêm, sửa, xoá sản phẩm, danh mục, đơn hàng và người dùng.",
            ],
            en: [
                "Customers can read the menu, search for products, add them to the cart and place an order. Managers have pages to add, edit and delete products, categories, orders and users.",
            ],
        },
        features: {
            vi: [
                "Đăng ký, đăng nhập và đăng xuất.",
                "Đổi số lượng trong giỏ bằng AJAX, tổng tiền cập nhật ngay.",
                "Đặt hàng và trang xác nhận đơn.",
                "Quản lý sản phẩm, danh mục, đơn hàng và người dùng.",
                "Xem thời tiết từ API Open-Meteo.",
            ],
            en: [
                "Sign up, login and logout.",
                "Change the quantity in the cart with AJAX. The total price updates right away.",
                "Place an order and see the confirmation page.",
                "Manage products, categories, orders and users.",
                "Weather data from the Open-Meteo API.",
            ],
        },
        gallery: [],
        github: [{ label: "GitHub", url: "https://github.com/PHUONGNAMKEM/CoffeeBasic" }],
        demoLink: "https://coffeebasic.ifanit.io.vn/",
    },
    {
        slug: "maze-game",
        type: TYPE_MINI,
        title: { vi: "Game Mê Cung Giải Cứu", en: "Maze Rescue Game" },
        summary: {
            vi: "Game mê cung 2D chạy trên trình duyệt. Kẻ địch đuổi theo bạn bằng thuật toán A*, còn game gợi ý đường đi bằng Hill Climbing.",
            en: "A 2D maze game in the browser. Enemies follow you with the A* algorithm, and the game shows you a path with Hill Climbing.",
        },
        thumb: image("maze-game", "thumb"),
        cover: image("maze-game", "cover"),
        role: { vi: "Lập trình game.", en: "Game developer." },
        period: { vi: "Tháng 12/2024 - Tháng 4/2025", en: "Dec 2024 - Apr 2025" },
        techStack: ["JavaScript", "HTML", "CSS", "Vite", "A*", "Hill Climbing"],
        overview: {
            vi: [
                "Bạn đi từ góc trên bên trái tới lối ra, tránh kẻ địch và chướng ngại vật. Dùng phím mũi tên để di chuyển và phím W, A, S, D để phá chướng ngại vật cạnh mình.",
                "Dự án này là cách mình thử các thuật toán tìm đường trong một trò chơi thật. Game chơi bằng bàn phím nên cần mở trên máy tính.",
            ],
            en: [
                "You move from the start to the exit, and you have to avoid enemies and walls. Use the arrow keys to move, and W, A, S, D to break a wall next to you.",
                "With this project, I tried path-finding algorithms in a real game. You need a keyboard, so please open it on a computer.",
            ],
        },
        features: {
            vi: [
                "Bản đồ chướng ngại vật ngẫu nhiên ở chế độ nhỏ, mê cung lớn 60 x 28 ô ở chế độ còn lại.",
                "Kẻ địch tìm đường ngắn nhất tới người chơi bằng A*, mỗi 0,3 giây đi một bước.",
                "Gợi ý đường tới lối ra bằng Hill Climbing sau mỗi bước đi.",
                "Phá chướng ngại vật để mở đường mới.",
            ],
            en: [
                "A small mode with random walls, and a large maze with 60 x 28 cells.",
                "Enemies find the shortest path to the player with A*. They move every 0.3 seconds.",
                "After each move, the game shows a path to the exit with Hill Climbing.",
                "Break walls to open a new way.",
            ],
        },
        gallery: [
            { src: image("maze-game", "01"), alt: { vi: "Chế độ nhỏ với chướng ngại vật ngẫu nhiên", en: "Small mode with random walls" } },
            { src: image("maze-game", "02"), alt: { vi: "Mê cung lớn", en: "Large maze" } },
        ],
        github: [{ label: "GitHub", url: "https://github.com/PHUONGNAMKEM/GameA-_HillClimbing" }],
        demoLink: "https://gorgame.cafeteriashop.io.vn/",
    },
    {
        slug: "shopee-home",
        type: TYPE_UI,
        title: { vi: "Giao Diện Trang Chủ Shopee", en: "Shopee Home Page" },
        summary: {
            vi: "Bài tập dựng lại trang chủ Shopee bằng HTML và CSS thuần, hiển thị tốt trên cả điện thoại.",
            en: "A practice project: I rebuilt the Shopee home page with only HTML and CSS. It also works on phones.",
        },
        thumb: image("shopee-home", "thumb"),
        cover: image("shopee-home", "cover"),
        role: { vi: "Dựng giao diện.", en: "UI developer." },
        techStack: ["HTML", "CSS", "Responsive", "Font Awesome"],
        overview: {
            vi: [
                "Mình dựng lại trang chủ Shopee để luyện HTML và CSS. Trang có nhiều phần nhỏ nằm sát nhau nên rất hợp để tập chia bố cục. Đây là bài luyện tập, không liên quan tới Shopee.",
            ],
            en: [
                "I rebuilt the Shopee home page to practice HTML and CSS. It has many small parts close together, so it is a good way to practice layouts. This is only for learning and has no connection with Shopee.",
            ],
        },
        features: {
            vi: [
                "Thanh đầu trang với tìm kiếm, thông báo và giỏ hàng.",
                "Danh mục, sắp xếp, lưới sản phẩm và phân trang.",
                "Bố cục lưới CSS và giao diện riêng cho điện thoại.",
            ],
            en: [
                "A header with search, notifications and a cart.",
                "Categories, sorting, a product grid and pages.",
                "A CSS grid layout, with a separate design for phones.",
            ],
        },
        gallery: [
            { src: image("shopee-home", "01"), alt: { vi: "Phân trang và cuối trang", en: "Page numbers and footer" } },
        ],
        github: [{ label: "GitHub", url: "https://github.com/PHUONGNAMKEM/ProjectShopee" }],
        demoLink: "https://project-shopee-beryl.vercel.app/",
    },
    {
        slug: "image-design",
        type: TYPE_UI,
        title: { vi: "Giao Diện Ảnh Đơn Giản", en: "Simple Image Page" },
        summary: {
            vi: "Trang giới thiệu một trang với ảnh, lịch sự kiện và form liên hệ, làm bằng HTML, CSS và JavaScript thuần.",
            en: "A one-page website with photos, an event list and a contact form. Made with plain HTML, CSS and JavaScript.",
        },
        thumb: image("image-design", "thumb"),
        cover: image("image-design", "cover"),
        role: { vi: "Dựng giao diện.", en: "UI developer." },
        techStack: ["HTML", "CSS", "JavaScript", "Responsive"],
        overview: {
            vi: ["Một trang đơn giản để luyện bố cục, menu trên điện thoại và hộp thoại (modal) bằng JavaScript thuần."],
            en: ["A simple page to practice layouts, a mobile menu and a modal with plain JavaScript."],
        },
        features: {
            vi: [
                "Menu thu gọn trên điện thoại, tự đóng sau khi chọn.",
                "Hộp thoại mua vé, bấm ra ngoài để đóng.",
                "Phần ảnh, lịch sự kiện và form liên hệ.",
            ],
            en: [
                "A mobile menu that closes after you choose an item.",
                "A ticket modal. Click outside to close it.",
                "Photos, an event list and a contact form.",
            ],
        },
        gallery: [
            { src: image("image-design", "01"), alt: { vi: "Đầu trang", en: "Top of the page" } },
            { src: image("image-design", "02"), alt: { vi: "Phần giới thiệu", en: "About section" } },
            { src: image("image-design", "03"), alt: { vi: "Phần liên hệ", en: "Contact section" } },
        ],
        github: [{ label: "GitHub", url: "https://github.com/PHUONGNAMKEM/ProjectDesignImg" }],
        demoLink: "https://project-design-img.vercel.app/",
    },
    {
        slug: "glasses-shop",
        type: TYPE_UI,
        title: { vi: "Website Bán Mắt Kính", en: "Glasses Shop Website" },
        summary: {
            vi: "Dự án đầu tiên của mình: giao diện cửa hàng mắt kính với trang chủ, danh sách sản phẩm và giỏ hàng.",
            en: "My first project: the UI of a glasses shop, with a home page, a product list and a cart.",
        },
        thumb: image("glasses-shop", "thumb"),
        cover: image("glasses-shop", "cover"),
        role: { vi: "Dựng giao diện.", en: "UI developer." },
        techStack: ["HTML", "CSS", "JavaScript", "Bootstrap", "Responsive"],
        overview: {
            vi: ["Đây là dự án đầu tiên mình viết bằng HTML, CSS và JavaScript thuần. Giao diện đơn giản, nhẹ nhàng, và mình đã làm rất kỹ từng chi tiết."],
            en: ["This is the first project I wrote with plain HTML, CSS and JavaScript. The design is simple and light, and I put a lot of care into it."],
        },
        features: {
            vi: [
                "Trang chủ với banner, sản phẩm bán chạy và tư vấn chọn kính theo khuôn mặt.",
                "Trang sản phẩm với bộ lọc theo màu, thương hiệu, chất liệu và hình dáng.",
                "Trang giỏ hàng.",
                "Bố cục riêng cho điện thoại và máy tính bảng.",
            ],
            en: [
                "A home page with banners, best sellers and tips to choose glasses for your face.",
                "A product page with filters: color, brand, material and shape.",
                "A cart page.",
                "Separate layouts for phones and tablets.",
            ],
        },
        gallery: [
            { src: image("glasses-shop", "01"), alt: { vi: "Sản phẩm bán chạy", en: "Best sellers" } },
            { src: image("glasses-shop", "02"), alt: { vi: "Danh sách sản phẩm và bộ lọc", en: "Product list and filters" } },
            { src: image("glasses-shop", "03"), alt: { vi: "Dịch vụ và chọn kính theo khuôn mặt", en: "Services and tips to choose glasses" } },
        ],
        github: [{ label: "GitHub", url: "https://github.com/PHUONGNAMKEM/ProjectMatKinh" }],
        demoLink: "https://project-mat-kinh.vercel.app/",
    },
]
