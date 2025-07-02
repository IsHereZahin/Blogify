export default function LoadMoreButton({ onClick, className = "", children = "Load more" }) {
    return (
        <div className="text-center">
            <button
                onClick={onClick}
                className={`border border-gray-300 text-gray-700 px-6 py-3 rounded-full hover:bg-gray-50 transition-colors cursor-pointer ${className}`}
            >
                {children}
            </button>
        </div>
    );
}