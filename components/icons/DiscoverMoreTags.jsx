import TagButton from "../ui/TagButton";

export default function DiscoverMoreTags() {
    return (
        <div className="mb-8">
            <h3 className="text-lg font-bold mb-4">
                Discover more of what matters to you
            </h3>
            <div className="flex flex-wrap gap-2">
                <TagButton label="Programming" isHighlighted />
                <TagButton label="Data Science" />
                <TagButton label="Technology" />
                <TagButton label="Self Improvement" />
                <TagButton label="Writing" />
                <TagButton label="Relationships" />
                <TagButton label="Machine Learning" />
                <TagButton label="Productivity" />
            </div>
        </div>
    );
}
