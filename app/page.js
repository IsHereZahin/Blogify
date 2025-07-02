import ArticlesFeed from "@/components/sections/ArticlesFeed";
import { getBlogs } from "@/lib/blog";
import { sortBlogs } from "@/utils/sortBlogs";
import { Suspense } from "react";

export default async function Home({ searchParams }) {
  const blogs = await getBlogs();

  const { categories, sort = "latest" } = searchParams || {};

  // category filter
  let filteredBlogs = blogs;
  if (categories) {
    const selectedCategories = categories.split(",");
    filteredBlogs = filteredBlogs.filter((blog) =>
      selectedCategories.includes(blog.category)
    );
  }

  // sort filter
  const sortedBlogs = sortBlogs(filteredBlogs, sort);

  return (
    <Suspense fallback={<div>Loading articles...</div>}>
      <ArticlesFeed blogs={sortedBlogs} />
    </Suspense>
  );
}