import { TFunction } from "i18next";
import { ApiError } from "@/api/client";

/** What went wrong, for the owner. For a bad form the server also says which field it is */
export const adminErrorText = ({ status, message, code }: ApiError, t: TFunction<"admin">) =>
    t([`error.${code}`, "error.other"], { status, message });
