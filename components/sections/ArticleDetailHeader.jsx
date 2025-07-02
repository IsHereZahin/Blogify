export default function ArticleDetailHeader() {
    return (
        <div className="mb-8">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
                The Ultimate Guide to Tailwind CSS v4: Whats New and Improved
            </h1>

            <div className="flex items-center mb-6">
                <img
                    src="https://learnwithsumit.com/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Finstructor.de111715.jpg&w=828&q=75"
                    alt="Sumit Saha"
                    className="h-12 w-12 rounded-full mr-4"
                />
                <div>
                    <div className="flex items-center">
                        <span className="font-medium mr-2">Sumit Saha</span>
                        <button className="text-green-600 text-sm font-medium">
                            Follow
                        </button>
                    </div>
                    <div className="flex items-center text-gray-500 text-sm mt-1">
                        <span>May 14, 2025</span>
                        <span className="mx-1">·</span>
                        <span className="bg-gray-100 px-2 py-1 rounded-full">
                            Web Development
                        </span>
                    </div>
                </div>
            </div>
        </div>
    );
}
