import CheckList from "./CheckList";

export default function WhyChooseUs() {
  const reasons = [
    "Open 24/7 for your convenience",
    "Fresh products delivered daily",
    "Wide selection of snacks, drinks, and essentials",
    "Friendly neighborhood service",
    "Competitive prices on all items",
    "Clean, well-organized store",
  ];

  return (
    <section>
      <div className="bg-gradient-to-br from-[var(--brand-orange)] to-[var(--brand-red)] rounded-xl shadow-lg p-8 md:p-12 text-white">
        <h2 className="text-3xl font-bold mb-6">Why Choose Convention Store?</h2>
        <CheckList items={reasons} light />
      </div>
    </section>
  );
}

