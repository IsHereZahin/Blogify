import Image from "next/image";
import Link from "next/link";
import Logo from "../../app/logo.svg";
import HamburgerIcon from "../icons/HamburgerIcon";

export default function Header() {
    return (
        <header className="border-b border-gray-200">
            <div className="container mx-auto px-4 py-4 flex justify-between items-center">
                <div className="flex items-center">
                    <Link href="/">
                        <Image
                            src={Logo}
                            alt="Logo"
                            className="h-12"
                            priority
                        />
                    </Link>
                </div>

                <nav className="hidden md:flex items-center space-x-6">
                    <a href="#" className="bg-black text-white px-4 py-2 rounded-full hover:bg-gray-800 transition-colors">Get started</a>
                </nav>

                <button className="md:hidden">
                    <HamburgerIcon className="h-8 w-8 text-gray-800" />
                </button>
            </div>
        </header>
    );
}