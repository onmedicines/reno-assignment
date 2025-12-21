import SchoolCards from "./SchoolCards";
import Link from "next/link";

export default function Schools() {
  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-12">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
          Discover Amazing Schools
        </h1>
        <p className="text-base text-gray-500 max-w-2xl mx-auto">
          Find the perfect educational institution for your needs
        </p>
      </div>
      <SchoolCards />
    </main>
  );
}
