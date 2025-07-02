export default function FooterLinks() {
    const links = [
        "Help",
        "Status",
        "Writers",
        "Blog",
        "Careers",
        "Privacy",
        "Terms",
        "About",
    ];

    return (
        <div className="mt-8 border-t border-gray-200 pt-8">
            <div className="flex flex-wrap text-sm text-gray-500 gap-x-4 gap-y-2">
                {links.map((label, index) => (
                    <a
                        key={index + 1}
                        href="#"
                        className="hover:text-gray-700 transition-colors"
                    >
                        {label}
                    </a>
                ))}
            </div>
        </div>
    );
}