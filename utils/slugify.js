export default function slugify(title) {
    if (!title || typeof title !== "string") return "";

    return title
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, "");
}
