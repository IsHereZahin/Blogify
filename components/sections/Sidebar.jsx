import DiscoverMoreTags from "../icons/DiscoverMoreTags";
import FooterLinks from "./FooterLinks";

export default function Sidebar() {
    return (
        <div className="lg:w-1/3 mt-10 lg:mt-0">
            <div className="sticky top-20">
                <DiscoverMoreTags />
                <FooterLinks />
            </div>
        </div>
    );
}
