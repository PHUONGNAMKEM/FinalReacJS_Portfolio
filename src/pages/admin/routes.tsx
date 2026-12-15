import { Route, Routes } from "react-router-dom";
import NotFoundPage from "pages/not.found";
import AdminPage from "./index";
import AdminPosts from "./posts";
import AdminPostEdit from "./post.edit";
import AdminProjects from "./projects";
import AdminProjectEdit from "./project.edit";
import AdminSections from "./sections";
import AdminSectionEdit from "./section.edit";

/** One file to download for the whole admin page */
const AdminRoutes = () => (
    <Routes>
        <Route element={<AdminPage />}>
            <Route index element={<AdminPosts />} />
            <Route path="posts/new" element={<AdminPostEdit />} />
            <Route path="posts/:id" element={<AdminPostEdit />} />
            <Route path="projects" element={<AdminProjects />} />
            <Route path="projects/new" element={<AdminProjectEdit />} />
            <Route path="projects/:slug" element={<AdminProjectEdit />} />
            <Route path="sections" element={<AdminSections />} />
            <Route path="sections/new" element={<AdminSectionEdit />} />
            <Route path="sections/:id" element={<AdminSectionEdit />} />
        </Route>
        <Route path="*" element={<NotFoundPage />} />
    </Routes>
);

export default AdminRoutes;
