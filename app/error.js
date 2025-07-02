"use client"; // Error components must be Client Components

import { useEffect } from "react";

export default function ErrorPage({ error, reset }) {
    useEffect(() => {
        // Log the error to an error reporting service
        console.error(error)
    }, [error])

    return (
        <div>
            <p className="text-lg text-red-500">Something went wrong!</p>
            <p className="text-md text-red-500">{error?.message}</p>
            <button
            className="cursor-pointer mt-3 bg-emerald-500 hover:bg-emerald-700 text-white font-bold py-2 px-4 rounded"
                onClick={
                    // Attempt to recover by trying to re-render the segment
                    () => reset()
                }
            >
                Try again
            </button>
        </div>
    );
}