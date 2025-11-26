import CategoryGrid from "./CategoryGrid";
import SectionHeading from "./SectionHeading";
import { categories } from "@/data/categories";

export default function CategoriesSection() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Shop by Category"
          subtitle="Browse our wide range of product categories"
        />
        <CategoryGrid categories={categories} />
      </div>
    </section>
  );
}
