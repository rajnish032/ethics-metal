import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import busbarMachine from "../../assets/Hydromech/Hydraulic Busbar Processing machine.jpg";
import clinchingMachine from "../../assets/Hydromech/Hydraulic Clinching Machine.jpg";
import rollingMachine from "../../assets/Hydromech/Hydro-Mechanical Plate Rolling Machine.jpg";
import sectionBending from "../../assets/Hydromech/Hydraulic Section Bending Machine.jpg";
import busbarBending from "../../assets/Hydromech/Hydraulic Busbar Bending.jpg";

gsap.registerPlugin(ScrollTrigger);

const aboutImages = [
  busbarMachine,
  clinchingMachine,
  rollingMachine,
  sectionBending,
  busbarBending,
];

const stats = [
  { value: "500+", label: "Machines Installed" },
  { value: "15+", label: "Years Experience" },
  { value: "100+", label: "Industrial Clients" },
  { value: "24/7", label: "Technical Support" },
];

const pillars = [
  {
    title: "Precision Engineering",
    copy: "High-performance machinery designed for accuracy, productivity and industrial efficiency.",
  },
  {
    title: "Custom Manufacturing",
    copy: "Tailored machinery solutions for unique production and fabrication requirements.",
  },
  {
    title: "Reliable Performance",
    copy: "Built with industrial-grade components for long-term durability and dependable operation.",
  },
];

const SLIDE_DURATION = 3500;

const About = () => {
  const sectionRef = useRef(null);
  const [currentImage, setCurrentImage] = useState(0);
  const [progressKey, setProgressKey] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % aboutImages.length);
      setProgressKey((k) => k + 1);
    }, SLIDE_DURATION);

    return () => clearInterval(timer);
  }, [progressKey]);

  const goTo = (index) => {
    setCurrentImage(index);
    setProgressKey((k) => k + 1);
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".about-heading", {
        y: 80,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".about-heading",
          start: "top 80%",
        },
      });

      gsap.from(".about-content", {
        y: 60,
        opacity: 0,
        stagger: 0.2,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".about-content-wrapper",
          start: "top 80%",
        },
      });

      gsap.from(".stat-item", {
        y: 50,
        opacity: 0,
        stagger: 0.15,
        duration: 0.8,
        scrollTrigger: {
          trigger: ".stats-section",
          start: "top 85%",
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="bg-[#0D1219] py-32 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <div className="about-heading text-center max-w-5xl mx-auto">
          <span className="inline-flex items-center gap-2.5 rounded-sm border border-[#FF6B1A]/30 bg-[#FF6B1A]/[0.08] px-3.5 py-1.5 font-mono text-[11px] tracking-[0.18em] uppercase text-[#FF8A4C]">
            About Us
          </span>

          <h2
            className="
            mt-7
            text-5xl
            md:text-7xl
            lg:text-[90px]
            font-black
            leading-[0.95]
            text-[#E8E2D5]
          "
          >
            Building Machines
            <span className="block text-[#FF6B1A]">
              That Drive Production
            </span>
          </h2>

          <p className="mt-8 text-lg md:text-xl text-[#9AA1AC] leading-8 max-w-3xl mx-auto">
            Ethics Metal Forming Machineries delivers advanced
            hydraulic and sheet metal processing machinery
            engineered for productivity, precision and long-term
            industrial performance.
          </p>
        </div>

        {/* Carousel */}
        <div className="relative mt-24">

          <div className="relative h-[600px] border border-white/10 bg-[#0A0E14]">
            <div
              className="absolute inset-0 opacity-[0.06] mix-blend-overlay pointer-events-none"
              style={{
                backgroundImage:
                  "linear-gradient(#C9CDD4 1px, transparent 1px), linear-gradient(90deg, #C9CDD4 1px, transparent 1px)",
                backgroundSize: "48px 48px",
              }}
            />

            {aboutImages.map((image, index) => (
              <img
                key={index}
                src={image}
                alt=""
                className={`
                  absolute
                  inset-0
                  h-full
                  w-full
                  object-contain
                  transition-all
                  duration-[1500ms]
                  ${
                    currentImage === index
                      ? "opacity-100 scale-100"
                      : "opacity-0 scale-105"
                  }
                `}
              />
            ))}
          </div>

          {/* Stats Badge */}
          <div
            className="
            absolute
            top-8
            left-0
            bg-[#0D1219]
            px-6
            py-4
            border-l-4
            border-[#FF6B1A]
          "
          >
            <h3 className="font-mono text-4xl font-bold text-white">
              500+
            </h3>

            <p className="text-sm text-[#9AA1AC]">
              Machines Installed
            </p>
          </div>

          <div
            className="
            absolute
            bottom-8
            right-0
            bg-[#FF6B1A]
            text-[#0A0E14]
            px-8
            py-5
          "
          >
            <h3 className="font-mono text-4xl font-bold">
              15+
            </h3>

            <p className="text-sm font-medium">
              Years Experience
            </p>
          </div>
        </div>

        {/* Progress indicators */}
        <div className="mt-8 flex justify-center gap-1.5">
          {aboutImages.map((_, index) => (
            <button
              key={index}
              onClick={() => goTo(index)}
              aria-label={`Show image ${index + 1}`}
              className="group relative h-[3px] w-10 overflow-hidden rounded-full bg-white/10"
            >
              {index === currentImage && (
                <span
                  key={progressKey}
                  className="absolute inset-y-0 left-0 block h-full bg-[#FF6B1A] motion-reduce:w-full"
                  style={{
                    animation: `about-progress ${SLIDE_DURATION}ms linear forwards`,
                  }}
                />
              )}
              {index < currentImage && (
                <span className="absolute inset-0 block bg-[#FF6B1A]/40" />
              )}
            </button>
          ))}
        </div>

        {/* Content */}
        <div
          className="
          about-content-wrapper
          mt-24
          grid
          md:grid-cols-3
          gap-px
          bg-white/10
          border
          border-white/10
        "
        >
          {pillars.map((pillar) => (
            <div
              key={pillar.title}
              className="about-content bg-[#0D1219] p-8"
            >
              <h3 className="text-2xl font-bold text-[#E8E2D5]">
                {pillar.title}
              </h3>

              <p className="mt-4 text-[#9AA1AC] leading-8">
                {pillar.copy}
              </p>
            </div>
          ))}
        </div>

        {/* Stats */}
        <div
          className="
          stats-section
          mt-24
          grid
          grid-cols-2
          lg:grid-cols-4
          gap-8
          border-t
          border-white/10
          pt-16
        "
        >
          {stats.map((item) => (
            <div key={item.label} className="stat-item">
              <h3 className="font-mono text-5xl font-black text-white">
                {item.value}
              </h3>

              <p className="mt-3 text-[#9AA1AC]">
                {item.label}
              </p>
            </div>
          ))}
        </div>

      </div>

      <style>{`
        @keyframes about-progress {
          from { width: 0%; }
          to { width: 100%; }
        }
      `}</style>
    </section>
  );
};

export default About;