"use client";

import LoadMoreButton from "../ui/LoadMoreButton";
import ArticleCard from "./ArticleCard";
import ArticleHeader from "./ArticleHeader";

export default function ArticlesFeed({ blogs }) {
    return (
        <div className="lg:w-2/3 lg:pr-12">
            <ArticleHeader />
            {blogs.map((blog, index) => (
                <ArticleCard key={index + 1} blog={blog} />
            ))}
            <LoadMoreButton />
        </div>
    );
}