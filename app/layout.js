// suppressHydrationWarning - https://nextjs.org/docs/messages/react-hydration-error

import Header from "@/components/sections/Header";
import MobileBottomNav from "@/components/sections/MobileBottomNav";
import Sidebar from "@/components/sections/Sidebar";
import "./globals.css";

export const metadata = {
  title: "LWS Blogify",
  description: "LWS Blogify | Learn with Sumit Assignment",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="bg-white text-gray-900" suppressHydrationWarning>
        <Header />
        <section className="py-10 border-t border-gray-200">
          <div className="container mx-auto px-4">
            <div className="flex flex-col lg:flex-row">
              <div className="lg:w-2/3 lg:pr-12">{children}</div>
              <Sidebar />
            </div>
          </div>
        </section>
        <MobileBottomNav />
      </body>
    </html>
  );
}
