import Link from "next/link";
import { Product } from "@/data/products";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <Link href={`/products/${product.category}/${product.id}`}>
      <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 border border-gray-100 group">
        {/* Product Image */}
        <div className="relative h-48 bg-gradient-to-br from-[var(--brand-orange)]/10 to-[var(--brand-red)]/10 overflow-hidden">
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-[var(--brand-orange)] text-5xl font-bold opacity-30">
              {product.name.charAt(0)}
            </span>
          </div>
          {product.featured && (
            <div className="absolute top-2 right-2 bg-[var(--brand-red)] text-white px-3 py-1 rounded-full text-xs font-semibold">
              Featured
            </div>
          )}
        </div>

        {/* Product Info */}
        <div className="p-4">
          <h3 className="text-lg font-semibold text-gray-800 mb-2 group-hover:text-[var(--brand-orange)] transition-colors">
            {product.name}
          </h3>
          <p className="text-sm text-gray-600 mb-3 line-clamp-2">
            {product.description}
          </p>
          <div className="flex items-center justify-between">
            <span className="text-xl font-bold text-[var(--brand-orange)]">
              ${product.price.toFixed(2)}
            </span>
            <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded-full capitalize">
              {product.category.replace("-", " ")}
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
