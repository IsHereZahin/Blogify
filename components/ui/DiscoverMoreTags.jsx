import { getBlogs } from "@/lib/blog";
import TagButton from "./TagButton";

export default async function DiscoverMoreTags() {
    const blogs = await getBlogs();
    const categories = new Set(blogs.map((blog) => blog.category));

    return (
        <div className="mb-8">
            <h3 className="text-lg font-bold mb-4">
                Discover more of what matters to you
            </h3>
            <div className="flex flex-wrap gap-2">
                {Array.from(categories).map((category) => (
                    <TagButton key={category} label={category} />
                ))}
            </div>
        </div>
    );
}