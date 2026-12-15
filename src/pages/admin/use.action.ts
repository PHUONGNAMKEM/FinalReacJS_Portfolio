import { useState } from "react";
import { useTranslation } from "react-i18next";
import { ApiError } from "@/api/client";
import { refreshSession } from "@/api/stores";
import { adminErrorText } from "helpers/admin.error";

/** Run a button action, and keep its error to show it */
export const useAction = () => {
    const { t } = useTranslation("admin");
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState<ApiError | null>(null);

    const run = async (action: () => Promise<unknown>) => {
        setBusy(true);
        setError(null);
        try {
            await action();
        } catch (reason) {
            if (!(reason instanceof ApiError)) throw reason;
            setError(reason);
            // Not logged in any more: show the login, the form is kept in the browser
            if (reason.code === "LOGIN_REQUIRED") void refreshSession();
        } finally {
            setBusy(false);
        }
    };
    return { busy, error: error && adminErrorText(error, t), run };
};
