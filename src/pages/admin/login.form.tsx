import { FormEvent, useState } from "react";
import { useTranslation } from "react-i18next";
import { login } from "@/api/stores";
import { useAction } from "./use.action";

const LoginForm = () => {
    const { t } = useTranslation("admin");
    const { busy, error, run } = useAction();
    const [password, setPassword] = useState("");

    const submit = (event: FormEvent) => {
        event.preventDefault();
        void run(() => login(password));
    };

    return (
        <form className="login-form" onSubmit={submit}>
            {/* not shown: tells the password manager of the browser which account this is */}
            <input type="text" name="username" autoComplete="username" value="admin" readOnly hidden />
            <label>
                <span className="form-label">{t("login.password")}</span>
                <input className="form-control" type="password" name="password" autoComplete="current-password" required autoFocus maxLength={200} value={password} onChange={event => setPassword(event.target.value)} />
            </label>
            {error && <p className="form-error" role="alert">{error}</p>}
            <button type="submit" className="btn btn-primary" disabled={busy}>{t(busy ? "login.checking" : "login.submit")}</button>
        </form>
    );
};

export default LoginForm;
