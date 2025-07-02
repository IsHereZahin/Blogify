"use client";
import { useRouter, useSearchParams } from "next/navigation";

export default function ArticleHeader() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const sort = searchParams.get("sort") || "latest";

    const handleChange = (e) => {
        const params = new URLSearchParams(searchParams);
        params.set("sort", e.target.value);
        router.push(`/?${params.toString()}`);
    };

    return (
        <div className="mb-6 flex justify-between items-center">
            <h2 className="text-2xl font-bold">Articles</h2>
            <div className="flex items-center">
                <label htmlFor="sort" className="text-sm font-medium text-gray-700 mr-2">
                    Sort by:
                </label>
                <select
                    id="sort"
                    name="sort"
                    value={sort}
                    onChange={handleChange}
                    className="border border-gray-300 text-gray-700 text-sm rounded-lg p-2"
                >
                    <option value="latest">Latest</option>
                    <option value="oldest">Oldest</option>
                </select>
            </div>
        </div>
    );
}