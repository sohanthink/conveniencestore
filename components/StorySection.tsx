export default function StorySection() {
  return (
    <section className="mb-16">
      <div className="bg-white rounded-xl shadow-lg p-8 md:p-12">
        <h2 className="text-3xl font-bold text-gray-900 mb-6 text-[var(--brand-orange)]">
          Our Story
        </h2>
        <div className="prose prose-lg max-w-none text-gray-700 space-y-4">
          <p>
            Convention Store started as a small neighborhood shop with one goal:
            to make everyday essentials accessible, affordable, and convenient
            for everyone. What began as a family-run business has grown into a
            trusted community destination.
          </p>
          <p>
            We understand the hustle of daily life. Whether you need a quick
            snack, a refreshing drink, fresh food on the go, or household
            essentials at any hour — we're here for you. Our shelves are stocked
            with care, ensuring you always find what you need.
          </p>
          <p>
            Today, we continue to serve our community with the same dedication
            and warmth that started it all. Every customer is family, and every
            visit matters to us.
          </p>
        </div>
      </div>
    </section>
  );
}

