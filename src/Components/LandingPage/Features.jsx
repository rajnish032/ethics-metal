import { useState } from "react";
import {
  Factory,
  ShieldCheck,
  Settings,
  Headphones,
} from "lucide-react";

import busbarMachine from "../../assets/Hydromech/Hydraulic Busbar Processing machine.jpg";
import clinchingMachine from "../../assets/Hydromech/Hydraulic Clinching Machine.jpg";
import rollingMachine from "../../assets/Hydromech/Hydro-Mechanical Plate Rolling Machine.jpg";
import sectionBending from "../../assets/Hydromech/Hydraulic Section Bending Machine.jpg";

const features = [
  {
    number: "01",
    icon: Factory,
    title: "Advanced Manufacturing",
    description:
      "Modern manufacturing processes ensure precision, consistency and superior product quality.",
    image: busbarMachine,
  },
  {
    number: "02",
    icon: ShieldCheck,
    title: "Reliable Performance",
    description:
      "Built with industrial-grade components for long-term durability and dependable operation.",
    image: clinchingMachine,
  },
  {
    number: "03",
    icon: Settings,
    title: "Custom Solutions",
    description:
      "Tailored machinery configurations designed to meet specific production requirements.",
    image: rollingMachine,
  },
  {
    number: "04",
    icon: Headphones,
    title: "After Sales Support",
    description:
      "Dedicated technical assistance, maintenance support and customer service.",
    image: sectionBending,
  },
];

const Features = () => {
  const [activeFeature, setActiveFeature] = useState(0);

  return (
    <section
      id="features"
      className="bg-[#0D1219] py-32 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}
        <div className="text-center max-w-4xl mx-auto">
          <span className="inline-flex items-center gap-2.5 rounded-sm border border-[#FF6B1A]/30 bg-[#FF6B1A]/[0.08] px-3.5 py-1.5 font-mono text-[11px] tracking-[0.18em] uppercase text-[#FF8A4C]">
            Why Choose Us
          </span>

          <h2 className="mt-7 text-5xl md:text-7xl font-black leading-[0.95] text-[#E8E2D5]">
            Engineering
            <span className="block text-[#FF6B1A]">
              Excellence
            </span>
          </h2>

          <p className="mt-8 text-lg text-[#9AA1AC] leading-8">
            Delivering reliable machinery solutions engineered
            for productivity, precision and long-term industrial
            performance.
          </p>
        </div>


        <div className="mt-20 grid lg:grid-cols-[1.05fr_0.95fr] gap-16 items-center">
          {/* Left Image */}
          <div className="relative">
            <div className="relative h-[600px] border border-white/10 bg-[#0A0E14]">
              <div
                className="absolute inset-0 opacity-[0.06] mix-blend-overlay pointer-events-none"
                style={{
                  backgroundImage:
                    "linear-gradient(#C9CDD4 1px, transparent 1px), linear-gradient(90deg, #C9CDD4 1px, transparent 1px)",
                  backgroundSize: "48px 48px",
                }}
              />

              {features.map((feature, index) => (
                <img
                  key={feature.number}
                  src={feature.image}
                  alt={feature.title}
                  className={`
                    absolute
                    inset-0
                    h-full
                    w-full
                    object-contain
                    transition-all
                    duration-700
                    ${
                      activeFeature === index
                        ? "opacity-100 scale-100"
                        : "opacity-0 scale-105"
                    }
                  `}
                />
              ))}
            </div>

            {/* Floating Badge */}
            <div
              className="
              absolute
              bottom-0
              left-0
              bg-[#0D1219]
              border-l-4
              border-[#FF6B1A]
              px-6
              py-4
            "
            >
              <h3 className="font-mono text-4xl font-bold text-[#E8E2D5]">
                500+
              </h3>

              <p className="text-[#9AA1AC] text-sm">
                Machines Installed
              </p>
            </div>
          </div>

          {/* Right Content */}
          <div>
            {features.map((feature, index) => {
              const Icon = feature.icon;

              return (
                <div
                  key={feature.number}
                  onMouseEnter={() =>
                    setActiveFeature(index)
                  }
                  className={`
                    group
                    py-8
                    border-b
                    border-white/10
                    cursor-pointer
                    transition-all
                  `}
                >
                  <div className="flex gap-6">
                    <span
                      className={`
                        font-mono
                        text-5xl
                        font-black
                        transition-all
                        ${
                          activeFeature === index
                            ? "text-[#FF6B1A]"
                            : "text-white/10"
                        }
                      `}
                    >
                      {feature.number}
                    </span>

                    <div className="flex-1">
                      <div className="flex items-center gap-4">
                        <Icon
                          size={24}
                          className={`
                            transition-all
                            ${
                              activeFeature === index
                                ? "text-[#FF6B1A]"
                                : "text-[#7A8190]"
                            }
                          `}
                        />

                        <h3
                          className={`
                            text-2xl
                            font-bold
                            transition-all
                            ${
                              activeFeature === index
                                ? "text-[#FF8A4C]"
                                : "text-[#E8E2D5]"
                            }
                          `}
                        >
                          {feature.title}
                        </h3>
                      </div>

                      <p className="mt-4 text-[#9AA1AC] leading-8">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;