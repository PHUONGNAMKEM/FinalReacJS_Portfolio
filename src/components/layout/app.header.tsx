import { useEffect, useState } from 'react';
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import { MdExpandMore, MdOutlineLightMode, MdNightlight } from "react-icons/md";
import { Link, NavLink } from 'react-router-dom';
import { useCurrentApp } from 'components/context/app.context';
import { useTranslation } from 'react-i18next';
import { NavDropdown } from 'react-bootstrap';
import { HAS_API } from '@/api/client';
import { useSections } from '@/api/stores';
import { useLanguage } from '@/hooks/useLanguage';
import './app.header.scss';
import viFlag from 'assets/svg/language/vi.svg';
import enFlag from 'assets/svg/language/en.svg';

type ThemeContextType = "light" | "dark";


function AppHeader() {
    const { theme, setTheme } = useCurrentApp();
    const { t, i18n } = useTranslation();
    const [expanded, setExpanded] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const closeMenu = () => setExpanded(false);
    const lang = useLanguage();
    const sections = useSections();

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 10);
        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, [])

    const handleMode = (mode: ThemeContextType) => {
        localStorage.setItem("theme", mode);
        setTheme(mode);
    }

    const renderFlag = (language: string) => {
        return (
            <img
                style={{ height: 20, width: 20 }}
                src={language === "en" ? enFlag : viFlag} alt={language}
            />
        )
    }

    return (
        <Navbar
            data-bs-theme={theme}
            expand="lg"
            expanded={expanded}
            onToggle={setExpanded}
            className={`app-header bg-body-tertiary ${scrolled || expanded ? "is-solid" : ""}`}
            style={{ zIndex: 1 }}
            fixed="top"
        >
            <Container>
                <Link className="navbar-brand" to="/" onClick={closeMenu}>
                    <span className='brand-green'>
                        {t("appHeader.brand")}
                    </span>
                </Link>
                <Navbar.Toggle aria-controls="basic-navbar-nav" />
                <Navbar.Collapse id="basic-navbar-nav">
                    <Nav className="me-auto">
                        <NavLink className="nav-link" to="/" onClick={closeMenu}>{t("appHeader.home")}</NavLink>
                        <NavLink className="nav-link" to="/project" onClick={closeMenu}>{t("appHeader.project")}</NavLink>
                        <NavLink className="nav-link" to="/about" onClick={closeMenu}>{t("appHeader.about")}</NavLink>
                        {HAS_API && <NavLink className="nav-link" to="/blog" onClick={closeMenu}>Blog</NavLink>}
                        {sections.length > 0 &&
                            <NavDropdown title={<>{t("appHeader.more")} <MdExpandMore aria-hidden="true" /></>}>
                                {sections.map(section => (
                                    <NavDropdown.Item key={section.slug} as={Link} to={`/section/${section.slug}`} className="header-language" onClick={closeMenu}>
                                        {section.title[lang]}
                                    </NavDropdown.Item>
                                ))}
                            </NavDropdown>
                        }
                    </Nav>
                    <Nav className="ms-auto">
                        <button
                            type="button"
                            className="nav-link header-button"
                            aria-label={t(theme === "light" ? "appHeader.toDark" : "appHeader.toLight")}
                            onClick={() => handleMode(theme === "light" ? "dark" : "light")}
                        >
                            {theme === "light" ? <MdOutlineLightMode size={20} /> : <MdNightlight size={20} />}
                        </button>

                        <NavDropdown title={renderFlag(i18n.resolvedLanguage!)} align="end">
                            <NavDropdown.Item as="button" type="button" className="header-language" onClick={() => i18n.changeLanguage("en")}>
                                <img style={{ height: 20, width: 20 }} src={enFlag} alt="" />
                                <span>English</span>
                            </NavDropdown.Item>
                            <NavDropdown.Item as="button" type="button" className="header-language" onClick={() => i18n.changeLanguage("vi")}>
                                <img style={{ height: 20, width: 20 }} src={viFlag} alt="" />
                                <span>Tiếng Việt</span>
                            </NavDropdown.Item>
                        </NavDropdown>
                    </Nav>
                </Navbar.Collapse>
            </Container>
        </Navbar>
    );
}

export default AppHeader;
