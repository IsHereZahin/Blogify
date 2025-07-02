'use client' // Error boundaries must be Client Components

import { useEffect } from 'react'

export default function ErrorPage({ error, reset }) {
    useEffect(() => {
        // Log the error to an error reporting service
        console.error(error)
    }, [error])

    return (
        <div>
            <h2>Something went wrong!</h2>
            <button
            className='bg-red-500 text-white px-4 py-2 rounded-full hover:bg-red-600 transition-colors cursor-pointer'
                onClick={
                    // Attempt to recover by trying to re-render the segment
                    () => reset()
                }
            >
                Try again
            </button>
        </div>
    )
}