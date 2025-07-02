import TagButton from "./TagButton";

export default function TagsList({ categories }) {
    return (
        <div className="flex flex-wrap gap-2">
            {Array.from(categories).map((category) => (
                <TagButton key={category} label={category} />
            ))}
        </div>
    );
}