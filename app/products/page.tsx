import PageHero from "@/components/PageHero";
import ProductCategories from "@/components/ProductCategories";
import AllProducts from "@/components/AllProducts";

export const metadata = {
  title: "Products - Convention Store",
  description:
    "Browse our wide selection of snacks, beverages, fresh food, and daily essentials.",
};

export default function Products() {
  return (
    <div className="min-h-screen bg-gray-50">
      <PageHero
        title="Our Products"
        subtitle="Fresh snacks, beverages, and everyday essentials for your convenience"
      />
      <ProductCategories />
      <AllProducts />
    </div>
  );
}
