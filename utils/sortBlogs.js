export function sortBlogs(blogs, type = "latest") {
  return [...blogs].sort((a, b) => {
    const dateA = new Date(a.date);
    const dateB = new Date(b.date);
    return type === "latest" ? dateB - dateA : dateA - dateB;
  });
}
