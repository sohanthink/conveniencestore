import PageHero from "@/components/PageHero";
import StorySection from "@/components/StorySection";
import InfoCard from "@/components/InfoCard";
import CoreValues from "@/components/CoreValues";
import WhyChooseUs from "@/components/WhyChooseUs";

export const metadata = {
  title: "About Us - Convention Store",
  description:
    "Learn about Convention Store, your neighborhood convenience store for fresh food, snacks, and daily essentials.",
};

export default function About() {
  return (
    <div className="min-h-screen bg-gray-50">
      <PageHero
        title="About Convention Store"
        subtitle="Your trusted neighborhood convenience store for fresh food and daily essentials"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <StorySection />

        {/* Mission & Vision */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          <InfoCard title="Our Mission" accentColor="orange">
            <p>
              To be your go-to neighborhood store, providing fresh food, quality
              products, and friendly service whenever you need us. We make daily
              life easier, one visit at a time.
            </p>
          </InfoCard>
          <InfoCard title="Our Vision" accentColor="red">
            <p>
              To become the most trusted and loved convenience store in our
              community — known for freshness, value, and a welcoming atmosphere
              that feels like home.
            </p>
          </InfoCard>
        </section>

        <CoreValues />
        <WhyChooseUs />
      </div>
    </div>
  );
}
