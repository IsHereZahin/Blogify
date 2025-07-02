"use client";

import { useSearchParams, useRouter } from "next/navigation";

export default function TagButton({ label }) {
    const router = useRouter();
    const searchParams = useSearchParams();
    const activeCategories = searchParams.get("categories")?.split(",") || [];

    const isActive = activeCategories.includes(label);

    const handleClick = () => {
        const updatedCategories = isActive
            ? activeCategories.filter((cat) => cat !== label)
            : [...activeCategories, label];

        const params = new URLSearchParams(searchParams);
        if (updatedCategories.length > 0) {
            params.set("categories", updatedCategories.join(","));
        } else {
            params.delete("categories");
        }

        router.push(`/?${params.toString()}`);
    };

    return (
        <button
            onClick={handleClick}
            className={`px-4 py-2 rounded-full text-sm transition-colors ${
                isActive 
                    ? "bg-green-200 font-medium" 
                    : "bg-gray-100 hover:bg-gray-200"
            }`}
        >
            {label}
        </button>
    );
}