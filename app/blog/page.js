import ArticleContent from "@/components/sections/ArticleContent";
import ArticleDetailHeader from "@/components/sections/ArticleDetailHeader";
import RecommendedArticlesSection from "@/components/sections/RecommendedArticlesSection";

export default function Home() {
    return (
        <div className="container mx-auto px-4 py-8 max-w-4xl">
            <ArticleDetailHeader />
            <ArticleContent />
            <RecommendedArticlesSection />
        </div>
    );
}