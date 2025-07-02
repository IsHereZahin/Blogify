"use client";

import { Suspense } from "react";
import LoadMoreButton from "../ui/LoadMoreButton";
import ArticleCard from "./ArticleCard";
import ArticleHeader from "./ArticleHeader";

export default function ArticlesFeed({ blogs }) {
    return (
        <>
            <Suspense fallback={<div>Loading header...</div>}>
                <ArticleHeader />
            </Suspense>
            {blogs.map((blog, index) => (
                <ArticleCard key={index + 1} blog={blog} />
            ))}
            <LoadMoreButton />
        </>
    );
}