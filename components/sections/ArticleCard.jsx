import Image from "next/image";
import BookmarkIcon from "../icons/BookmarkIcon";
import Link from "next/link";
import slugify from "@/utils/slugify";
import getFirstParagraphFromHTML from "@/utils/getFirstParagraphFromHTML";

export default function ArticleCard({ blog }) {
    const { title, author, description, date, category } = blog;
    const slug = slugify(title);
    const shortDescription = getFirstParagraphFromHTML(description);

    return (
        <article className="mb-10 pb-10 border-b border-gray-200">
            <div className="flex items-center mb-4">
                <Image
                    src={author.avatar}
                    alt={author.name}
                    width={24}
                    height={24}
                    className="rounded-full mr-2"
                />
                <span className="text-sm font-medium">{author.name}</span>
            </div>

            <Link
                href={`/blog/${slug}`}
                className="text-xl font-bold mb-2 hover:underline cursor-pointer block"
            >
                {title}
            </Link>

            <p className="text-gray-700 mb-4">
                {shortDescription}...
            </p>

            <div className="flex justify-between items-center">
                <div className="flex items-center text-gray-500 text-sm">
                    <span>{date}</span>
                    <span className="mx-1">·</span>
                    <span className="bg-gray-100 px-2 py-1 rounded-full">{category}</span>
                </div>

                <button className="text-gray-400 hover:text-gray-600">
                    <BookmarkIcon />
                </button>
            </div>
        </article>
    );
}