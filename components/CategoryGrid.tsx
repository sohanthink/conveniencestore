import Link from "next/link";
import { Category } from "@/data/categories";

interface CategoryGridProps {
  categories: Category[];
}

export default function CategoryGrid({ categories }: CategoryGridProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {categories.map((category) => (
        <Link key={category.id} href={`/products/${category.slug}`}>
          <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 border-2 border-transparent hover:border-[var(--brand-orange)] group cursor-pointer">
            {/* Category Image */}
            <div className="relative h-40 bg-gradient-to-br from-[var(--brand-orange)] to-[var(--brand-red)] overflow-hidden">
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-white text-6xl font-bold opacity-40 group-hover:opacity-60 transition-opacity">
                  {category.name.charAt(0)}
                </span>
              </div>
            </div>

            {/* Category Info */}
            <div className="p-5">
              <h3 className="text-xl font-bold text-gray-800 mb-2 group-hover:text-[var(--brand-orange)] transition-colors">
                {category.name}
              </h3>
              <p className="text-sm text-gray-600">{category.description}</p>
              <div className="mt-4 flex items-center text-[var(--brand-orange)] font-semibold group-hover:text-[var(--brand-red)] transition-colors">
                <span>Explore</span>
                <svg
                  className="w-5 h-5 ml-2 transform group-hover:translate-x-1 transition-transform"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </div>
            </div>
          </div>
        </Link>
      ))}
    </div>
  );
}
