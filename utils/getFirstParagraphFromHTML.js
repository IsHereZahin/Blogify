export default function getFirstParagraphFromHTML(html) {
    if (!html || typeof html !== "string") return "";

    const match = html.match(/<p[^>]*>(.*?)<\/p>/i);
    if (match && match[1]) {
        return match[1].trim();
    }

    return "";
}