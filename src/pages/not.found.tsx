import { Container } from "react-bootstrap";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";

const NotFoundPage = () => {
    const { t } = useTranslation();

    return (
        <Container className="py-5 my-5 text-center">
            <h1 className="brand-red">404</h1>
            <p>{t("notFound.text")}</p>
            <Link className="btn btn-primary" to="/">{t("notFound.home")}</Link>
        </Container>
    )
}

export default NotFoundPage;
