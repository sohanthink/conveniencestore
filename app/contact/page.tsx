import PageHero from "@/components/PageHero";
import ContactForm from "@/components/ContactForm";
import ContactInfo from "@/components/ContactInfo";

export const metadata = {
  title: "Contact Us - Convention Store",
  description:
    "Get in touch with Convention Store. Visit us, call us, or send us a message.",
};

export default function Contact() {
  return (
    <div className="min-h-screen bg-gray-50">
      <PageHero
        title="Contact Us"
        subtitle="We'd love to hear from you. Get in touch with us today!"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <ContactForm />
          <ContactInfo />
        </div>
      </div>
    </div>
  );
}
