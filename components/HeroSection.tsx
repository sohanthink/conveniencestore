import Link from "next/link";

export default function HeroSection() {
  return (
    <div className="relative bg-gradient-to-br from-[var(--brand-orange)] to-[var(--brand-red)] text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28">
        <div className="relative z-10 text-center md:text-left">
          <span className="inline-block bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-medium mb-6">
            Fresh Food & Daily Essentials
          </span>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6 leading-tight">
            Your Neighborhood
            <br />
            <span className="text-white/90">Convenience Store</span>
          </h1>
          <p className="text-xl sm:text-2xl mb-8 text-white/80 max-w-2xl">
            Fresh groceries, snacks, beverages, and everyday essentials — all in one place.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <Link
              href="/products"
              className="inline-flex items-center justify-center px-8 py-4 bg-white text-[var(--brand-orange)] font-bold rounded-full hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 shadow-lg"
            >
              Browse Products
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center px-8 py-4 bg-transparent border-2 border-white text-white font-semibold rounded-full hover:bg-white hover:text-[var(--brand-red)] transition-all duration-300"
            >
              Visit Us Today
            </Link>
          </div>
        </div>

        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-72 h-72 bg-white opacity-10 rounded-full -mr-36 -mt-36"></div>
        <div className="absolute bottom-0 left-1/2 w-96 h-96 bg-[var(--brand-red)] opacity-20 rounded-full -mb-48"></div>
      </div>
    </div>
  );
}
