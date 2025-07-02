import ArticlesFeed from "@/components/sections/ArticlesFeed";
import { getBlogs } from "@/lib/blog";

export default async function Home() {
  const blogs = await getBlogs();
  // console.log(blogs);

  return <ArticlesFeed blogs={blogs} />;
}