import { api, ApiError } from "@/api/client";

const MAX_SIDE = 1600;
const QUALITY = 0.82;
const MAX_ORIGINAL_MB = 20;

export const ACCEPTED_IMAGES = "image/png,image/jpeg,image/webp";

const toBlob = (canvas: HTMLCanvasElement, type: string) =>
    new Promise<Blob | null>(resolve => canvas.toBlob(resolve, type, QUALITY));

/** A smaller copy: longest side 1600px, WEBP (JPEG when the browser cannot write WEBP) */
const compress = async (file: File): Promise<Blob> => {
    const picture = await createImageBitmap(file);
    const scale = Math.min(1, MAX_SIDE / Math.max(picture.width, picture.height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.max(1, Math.round(picture.width * scale));
    canvas.height = Math.max(1, Math.round(picture.height * scale));
    canvas.getContext("2d")!.drawImage(picture, 0, 0, canvas.width, canvas.height);
    picture.close();

    // some browsers cannot write WEBP and silently return PNG
    let blob = await toBlob(canvas, "image/webp");
    if (blob?.type !== "image/webp") blob = await toBlob(canvas, "image/jpeg");
    // Always the new copy when it exists: it has no GPS position or camera data inside
    return blob ?? file;
};

/** Make the picture small, send it to the server and return its address */
export const uploadImage = async (file: File): Promise<string> => {
    const badImage = () => new ApiError(400, "Bad image", "BAD_IMAGE");
    if (!ACCEPTED_IMAGES.split(",").includes(file.type) || file.size > MAX_ORIGINAL_MB * 1024 * 1024) throw badImage();
    const blob = await compress(file).catch(() => { throw badImage(); });

    const form = new FormData();
    form.append("image", blob, "image");
    return (await api<{ url: string }>("/admin/images", { method: "POST", body: form })).url;
};
