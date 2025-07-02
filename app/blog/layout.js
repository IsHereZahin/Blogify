import ArticleContent from "@/components/sections/ArticleContent";
import ArticleDetailHeader from "@/components/sections/ArticleDetailHeader";
import RecommendedArticlesSection from "@/components/sections/RecommendedArticlesSection";

export const metadata = {
    title: "Blog Details | LWS Blogify",
    description: "Blog Details | LWS Blogify",
};

export default function RootLayout({ children }) {
    return (
        <div className="lg:w-2/3 lg:pr-12">
            {children}
        </div>
    );
}
