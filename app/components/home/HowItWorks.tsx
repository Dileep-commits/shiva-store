import { ShoppingBag, Upload, Printer, Truck } from "lucide-react";

const steps = [
  {
    icon: ShoppingBag,
    title: "Choose Product",
    description: "Select a T-Shirt, Hoodie, Mug, Cap, or any printable product.",
  },
  {
    icon: Upload,
    title: "Upload Design",
    description: "Upload your logo, image, or create your own design online.",
  },
  {
    icon: Printer,
    title: "Printing",
    description: "We professionally print your design using premium technology.",
  },
  {
    icon: Truck,
    title: "Fast Delivery",
    description: "Your custom product is packed and delivered to your doorstep.",
  },
];

export default function HowItWorks() {
  return (
    <section className="bg-slate-950 text-white py-24">
      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-5xl font-bold text-center">
          How It Works
        </h2>

        <p className="text-center text-gray-400 mt-4 mb-16">
          Get your custom apparel in four simple steps.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <div
                key={step.title}
                className="bg-black rounded-3xl border border-gray-800 p-8 text-center hover:border-blue-500 transition"
              >
                <div className="w-16 h-16 rounded-full bg-blue-600 flex items-center justify-center mx-auto mb-6">
                  <Icon className="w-8 h-8 text-white" />
                </div>

                <div className="text-blue-500 font-bold text-lg mb-2">
                  Step {index + 1}
                </div>

                <h3 className="text-2xl font-semibold mb-4">
                  {step.title}
                </h3>

                <p className="text-gray-400 leading-7">
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}