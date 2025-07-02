export default function TagButton({ label, href = "#", isHighlighted = false }) {
    return (
        <a
            href={href}
            className={`${isHighlighted ? "bg-green-200 font-medium" : "bg-gray-100"
                } px-4 py-2 rounded-full text-sm hover:bg-gray-200 transition-colors`}
        >
            {label}
        </a>
    );
}
