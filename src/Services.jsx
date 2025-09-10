import React from "react";
import { Code, PenTool, Smartphone } from "lucide-react";

export default function Services() {
  const services = [
    {
      icon: <Code className="w-10 h-10 text-indigo-600 dark:text-indigo-400" />,
      title: "Web Development",
      desc: "Modern, responsive, and fast websites built with the latest technologies.",
    },
    {
      icon: <PenTool className="w-10 h-10 text-indigo-600 dark:text-indigo-400" />,
      title: "UI/UX Design",
      desc: "Beautiful and user-friendly designs to deliver the best user experience.",
    },
    {
      icon: <Smartphone className="w-10 h-10 text-indigo-600 dark:text-indigo-400" />,
      title: "App Development",
      desc: "Cross-platform mobile applications tailored to your business needs.",
    },
  ];

  return (
    <section className="py-16 bg-gray-50 dark:bg-gray-900" id="services">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-800 dark:text-white">
            Our Services
          </h2>
          <p className="mt-2 text-gray-600 dark:text-gray-400">
            We provide top-notch solutions to help your business grow.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => (
            <div
              key={i}
              className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-md hover:shadow-xl transition"
            >
              <div className="flex justify-center mb-4">{service.icon}</div>
              <h3 className="text-xl font-semibold text-gray-800 dark:text-white text-center mb-2">
                {service.title}
              </h3>
              <p className="text-gray-600 dark:text-gray-400 text-center">
                {service.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
