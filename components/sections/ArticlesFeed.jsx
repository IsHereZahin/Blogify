"use client";

import { Suspense, useState } from "react";
import LoadMoreButton from "../ui/LoadMoreButton";
import ArticleCard from "./ArticleCard";
import ArticleHeader from "./ArticleHeader";

export default function ArticlesFeed({ blogs }) {
    const [visibleCount, setVisibleCount] = useState(10);

    // Slice first 10 blogs
    const visibleBlogs = blogs.slice(0, visibleCount);

    // Check more blogs to load
    const hasMore = visibleCount < blogs.length;

    const handleLoadMore = () => {
        setVisibleCount(prevCount => prevCount + 10);
    };

    return (
        <>
            <Suspense fallback={<div>Loading header...</div>}>
                <ArticleHeader />
            </Suspense>

            <div className="space-y-6">
                {visibleBlogs.map((blog, index) => (
                    <ArticleCard key={index + 1} blog={blog} />
                ))}
            </div>

            {hasMore && (
                <div className="mt-8 text-center">
                    <LoadMoreButton onClick={handleLoadMore} />
                </div>
            )}

            {!hasMore && blogs.length > 10 && (
                <div className="mt-8 text-center text-gray-500">
                    <p>You have reached the end of articles 🎉</p>
                </div>
            )}
        </>
    );
}