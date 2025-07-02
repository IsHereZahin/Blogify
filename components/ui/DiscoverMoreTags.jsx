import { getBlogs } from "@/lib/blog";
import { Suspense } from "react";
import TagsList from "./TagsList";

export default async function DiscoverMoreTags() {
    const blogs = await getBlogs();
    const categories = new Set(blogs.map((blog) => blog.category));

    return (
        <div className="mb-8">
            <h3 className="text-lg font-bold mb-4">
                Discover more of what matters to you
            </h3>
            <Suspense fallback={<div>Loading tags...</div>}>
                <TagsList categories={categories} />
            </Suspense>
        </div>
    );
}