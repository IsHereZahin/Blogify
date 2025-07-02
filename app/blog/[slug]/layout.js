import { getBlogs } from "@/lib/blog";
import slugify from "@/utils/slugify";

export async function generateMetadata({ params }) {
    const { slug } = params;
    const blogs = await getBlogs();
    const blog = blogs.find((b) => slugify(b.title) === slug);

    if (!blog) {
        return {
            title: "Blog Not Found | LWS Blogify",
            description: "The requested blog could not be found.",
        };
    }

    return {
        title: `${blog.title} | LWS Blogify`,
        description: blog.description.replace(/<\/?[^>]+(>|$)/g, "").slice(0, 160),
    };
}

export default function BlogDetailsLayout({ children }) {
    return (
        <div className="lg:w-2/3 lg:pr-12">
            {children}
        </div>
    );
}
