export default function getRecommendedBlogs(blogs, blog, limit = 4) {
    const currentBlog = blog;
    const sameCategory = blogs.filter(b => b.category === currentBlog.category && b.title !== currentBlog.title);
    const others = blogs.filter(b => b.category !== currentBlog.category && b.title !== currentBlog.title);

    return sameCategory.length >= limit
        ? sameCategory.slice(0, limit)
        : [
            ...sameCategory,
            ...others.slice(0, limit - sameCategory.length)
        ];
}
