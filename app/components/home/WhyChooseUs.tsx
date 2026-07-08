import { Truck, ShieldCheck, Palette, CreditCard } from "lucide-react";

const features = [
  {
    icon: Truck,
    title: "Fast Delivery",
    description: "Quick and reliable shipping across India.",
  },
  {
    icon: Palette,
    title: "Custom Printing",
    description: "Upload your own logo, artwork, or text with ease.",
  },
  {
    icon: ShieldCheck,
    title: "Premium Quality",
    description: "High-quality fabrics and durable printing techniques.",
  },
  {
    icon: CreditCard,
    title: "Secure Payments",
    description: "Safe and trusted online payment options.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="bg-black text-white py-24">
      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-5xl font-bold text-center">
          Why Choose Us
        </h2>

        <p className="text-gray-400 text-center mt-4 mb-16">
          We make custom apparel simple, fast, and premium.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <div
                key={feature.title}
                className="bg-slate-900 rounded-3xl border border-gray-800 p-8 hover:border-blue-500 transition"
              >
                <Icon className="w-12 h-12 text-blue-500 mb-6" />

                <h3 className="text-2xl font-semibold">
                  {feature.title}
                </h3>

                <p className="mt-4 text-gray-400 leading-7">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}