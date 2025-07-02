import { getBlogs } from "@/lib/blog";
import slugify from "@/utils/slugify";

import ArticleContent from "@/components/sections/ArticleContent";
import ArticleDetailHeader from "@/components/sections/ArticleDetailHeader";
import RecommendedArticlesSection from "@/components/sections/RecommendedArticlesSection";
import getRecommendedBlogs from "@/utils/getRecommendedBlogs";

export default async function BlogDetailsPage({ params }) {
    const { slug } = params;
    const blogs = await getBlogs();

    const blog = blogs.find((b) => slugify(b.title) === slug);
    if (!blog) {
        return (
            <div className="text-center py-20">
                <h1 className="text-4xl font-extrabold mb-4 text-red-600">404</h1>
                <h2 className="text-2xl font-semibold mb-6">Oops! Blog Not Found</h2>
                <p className="mb-8 text-gray-700">
                    Sorry, the blog you are looking for was not found.
                </p>{" "}
            </div>
        );
    }

    const recommendedBlogs = getRecommendedBlogs(blogs, blog, 4);

    return (
        <div className="container mx-auto px-4 py-8 max-w-4xl">
            <ArticleDetailHeader
                title={blog.title}
                author={blog.author}
                date={blog.date}
                category={blog.category}
            />
            <ArticleContent description={blog.description} />
            <RecommendedArticlesSection recommendedBlogs={recommendedBlogs} />
        </div>
    );
}