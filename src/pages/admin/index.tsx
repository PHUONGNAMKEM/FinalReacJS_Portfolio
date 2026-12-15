import { Container } from "react-bootstrap";
import { useTranslation } from "react-i18next";
import { NavLink, Outlet } from "react-router-dom";
import { logout, useSession } from "@/api/stores";
import { usePageTitle } from "@/hooks/usePageTitle";
import LoginForm from "./login.form";
import { useAction } from "./use.action";
import "components/blog/blog.scss";
import "./admin.scss";

const TABS = [
    { to: "/admin", label: "tabPosts", end: true },
    { to: "/admin/projects", label: "tabProjects" },
    { to: "/admin/sections", label: "tabSections" },
];

/**
 * Only for the owner. No page links to it: type /admin.
 * The password is checked by the server, for every request. Here it only decides what is shown.
 */
const AdminPage = () => {
    const { t } = useTranslation("admin");
    const { data: { isAdmin }, loaded } = useSession();
    const { busy, error, run } = useAction();
    usePageTitle(t("title"));

    return (
        <Container className="blog-page admin-page">
            <div className="account-bar">
                <h1>{t("title")}</h1>
                {isAdmin && <button type="button" className="btn btn-outline-secondary" disabled={busy} onClick={() => run(logout)}>{t("login.logout")}</button>}
            </div>
            {error && <p className="form-error" role="alert">{error}</p>}
            {!loaded && <p className="page-note" role="status">{t("loading")}</p>}
            {loaded && !isAdmin && <LoginForm />}
            {isAdmin && <>
                <nav className="admin-tabs" aria-label={t("title")}>
                    {TABS.map(({ label, ...link }) => (
                        <NavLink key={link.to} {...link} className={({ isActive }) => `btn ${isActive ? "btn-primary" : "btn-outline-primary"}`}>{t(label)}</NavLink>
                    ))}
                </nav>
                <Outlet />
            </>}
        </Container>
    );
};

export default AdminPage;
