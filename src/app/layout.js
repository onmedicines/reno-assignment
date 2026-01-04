import "./globals.css";
import Link from "next/link";

export const metadata = {
  title: "school hub",
  description: "Publicly create and view catalogue of schools",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="antialiased">
        <nav className="sticky top-0 z-50 backdrop-blur-md bg-white/95 border-b border-gray-200 shadow-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-20">
              <Link href="/" className="flex items-center gap-2">
                <span className="text-lg font-bold text-gray-900">
                  School<span className="text-blue-500">Hub</span>
                </span>
              </Link>
              <Link
                href={"/add"}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm bg-sky-500 text-white font-semibold rounded-full shadow-lg shadow-sky-500/30 hover:shadow-xl hover:bg-sky-600 hover:scale-105 transition-all duration-300"
              >
                <span className="text-lg mb-1">+</span>
                <span className="hidden sm:inline">Add School</span>
              </Link>
            </div>
          </div>
        </nav>
        <div className="min-h-screen">{children}</div>
      </body>
    </html>
  );
}
