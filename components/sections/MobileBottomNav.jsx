import HomeIcon from "@/components/icons/HomeIcon";
import NotificationIcon from "@/components/icons/NotificationIcon";
import ProfileIcon from "@/components/icons/ProfileIcon";
import SearchIcon from "@/components/icons/SearchIcon";

export default function MobileBottomNav() {
    return (
        <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-4 py-3 z-50">
            <div className="flex justify-between">
                <a href="#" className="flex flex-col items-center">
                    <HomeIcon className="h-6 w-6" />
                    <span className="text-xs mt-1">Home</span>
                </a>
                <a href="#" className="flex flex-col items-center">
                    <SearchIcon className="h-6 w-6" />
                    <span className="text-xs mt-1">Search</span>
                </a>
                <a href="#" className="flex flex-col items-center">
                    <NotificationIcon className="h-6 w-6" />
                    <span className="text-xs mt-1">Notifications</span>
                </a>
                <a href="#" className="flex flex-col items-center">
                    <ProfileIcon className="h-6 w-6" />
                    <span className="text-xs mt-1">Profile</span>
                </a>
            </div>
        </nav>
    );
}
