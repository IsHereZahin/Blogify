import RecommendedArticleCard from "./RecommendedArticleCard";

export default function RecommendedArticlesSection({ recommendedBlogs }) {
    return (
        <section className="bg-gray-50 py-12 mt-12">
            <div className="container mx-auto px-4 max-w-4xl">
                <h3 className="text-xl font-bold mb-6">Recommended Blogs</h3>

                <div className="grid grid-cols-2 gap-4">
                    {recommendedBlogs.map((blog, index) => (
                        <RecommendedArticleCard key={index + 1} blog={blog} />
                    ))}
                </div>
            </div>
        </section>
    );
}