/** Lower case, without Vietnamese accents: "Bán Sách" -> "ban sach" */
export const toSearchText = (text: string) =>
    text.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d");
