import LoadMoreButton from "../ui/LoadMoreButton";
import ArticleCard from "./ArticleCard";
import ArticleHeader from "./ArticleHeader";

export default function ArticlesFeed() {
    return (
        <div className="lg:w-2/3 lg:pr-12">
            <ArticleHeader />
            <ArticleCard />
            <ArticleCard />
            <LoadMoreButton />
        </div>
    );
}
