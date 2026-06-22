// import { ArrowRight, ArrowUpRight } from "lucide-react";
// import { useEffect, useState } from "react";

// import busbarMachine from "../../assets/Hydromech/Hydraulic Busbar Processing machine.jpg";
// import clinchingMachine from "../../assets/Hydromech/Hydraulic Clinching Machine.jpg";
// import rollingMachine from "../../assets/Hydromech/Hydro-Mechanical Plate Rolling Machine.jpg";
// import sectionBending from "../../assets/Hydromech/Hydraulic Section Bending Machine.jpg";
// import punchingStation from "../../assets/Hydromech/Punching Station.jpg";
// import shearingStation from "../../assets/Hydromech/Shearing Station.jpg";

// const heroImages = [
//   {
//     image: busbarMachine,
//     title: "Busbar Processing Machine",
//     code: "BPM-120",
//     specs: [
//       { label: "Capacity", value: "120", unit: "T" },
//       { label: "Stations", value: "3-in-1", unit: "" },
//       { label: "Max width", value: "120", unit: "mm" },
//     ],
//   },
//   {
//     image: sectionBending,
//     title: "Section Bending Machine",
//     code: "SBM-300",
//     specs: [
//       { label: "Capacity", value: "300", unit: "T" },
//       { label: "Rolls", value: "3", unit: "" },
//       { label: "Max section", value: "200", unit: "mm" },
//     ],
//   },
//   {
//     image: punchingStation,
//     title: "Punching Station",
//     code: "PS-160",
//     specs: [
//       { label: "Capacity", value: "160", unit: "T" },
//       { label: "Stroke rate", value: "45", unit: "/min" },
//       { label: "Max thickness", value: "25", unit: "mm" },
//     ],
//   },
//   {
//     image: shearingStation,
//     title: "Shearing Station",
//     code: "SS-200",
//     specs: [
//       { label: "Capacity", value: "200", unit: "T" },
//       { label: "Blade length", value: "3200", unit: "mm" },
//       { label: "Max thickness", value: "20", unit: "mm" },
//     ],
//   },
//   {
//     image: clinchingMachine,
//     title: "Hydraulic Clinching Machine",
//     code: "HCM-80",
//     specs: [
//       { label: "Capacity", value: "80", unit: "T" },
//       { label: "Cycle time", value: "3.5", unit: "s" },
//       { label: "Throat depth", value: "400", unit: "mm" },
//     ],
//   },
//   {
//     image: rollingMachine,
//     title: "Plate Rolling Machine",
//     code: "PRM-250",
//     specs: [
//       { label: "Capacity", value: "250", unit: "T" },
//       { label: "Rolls", value: "4", unit: "" },
//       { label: "Max plate", value: "25", unit: "mm" },
//     ],
//   },
// ];

// const SLIDE_DURATION = 6000;

// const Hero = () => {
//   const [currentImage, setCurrentImage] = useState(0);
//   const [progressKey, setProgressKey] = useState(0);

//   useEffect(() => {
//     const timer = setInterval(() => {
//       setCurrentImage((prev) => (prev + 1) % heroImages.length);
//       setProgressKey((k) => k + 1);
//     }, SLIDE_DURATION);

//     return () => clearInterval(timer);
//   }, [progressKey]);

//   const goTo = (index) => {
//     setCurrentImage(index);
//     setProgressKey((k) => k + 1);
//   };

//   const active = heroImages[currentImage];

//   return (
//     <section
//       id="hero"
//       className="relative min-h-screen pt-[136px] overflow-hidden bg-[#0A0E14]"
//     >
//       {/* Background Carousel */}
//       <div className="absolute inset-0">
//         {heroImages.map((item, index) => (
//           <div
//             key={index}
//             className={`absolute inset-0 bg-cover bg-center bg-no-repeat transition-[opacity,transform] duration-[1800ms] ease-out ${
//               currentImage === index
//                 ? "opacity-100 scale-100"
//                 : "opacity-0 scale-105"
//             }`}
//             style={{
//               backgroundImage: `url(${item.image})`,
//             }}
//           />
//         ))}
//       </div>
//       <div className="absolute inset-0 bg-gradient-to-r from-[#0A0E14] via-[#0A0E14]/85 to-[#0A0E14]/30" />
//       <div className="absolute inset-0 bg-gradient-to-t from-[#0A0E14]/90 via-transparent to-[#0A0E14]/40" />

//       <div
//         className="absolute inset-0 opacity-[0.07] mix-blend-overlay"
//         style={{
//           backgroundImage:
//             "linear-gradient(#C9CDD4 1px, transparent 1px), linear-gradient(90deg, #C9CDD4 1px, transparent 1px)",
//           backgroundSize: "48px 48px",
//         }}
//       />

//       {/* Content */}
//       <div className="relative z-20 flex items-center min-h-[calc(100vh-136px)]">
//         <div className="max-w-7xl mx-auto px-6 w-full">
//           <div className="max-w-2xl">
//             <div className="inline-flex items-center gap-2.5 rounded-sm border border-[#FF6B1A]/30 bg-[#FF6B1A]/[0.08] px-3.5 py-1.5">
//               <span className="relative flex h-1.5 w-1.5">
//                 <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#FF6B1A] opacity-75 motion-reduce:animate-none" />
//                 <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#FF6B1A]" />
//               </span>
//               <span className="font-mono text-[11px] tracking-[0.18em] uppercase text-[#FF8A4C]">
//                 Trusted Industrial Manufacturer
//               </span>
//             </div>

//             <h1 className="mt-7 text-[3.25rem] leading-[0.95] tracking-tight text-[#E8E2D5] md:text-7xl xl:text-[5.5rem]">
//               <span className="font-light">Metal Forming</span>
//               <span className="block font-black text-white">
//                 Machinery<span className="text-[#FF6B1A]">.</span>
//               </span>
//             </h1>

//             <div className="mt-7 flex items-center gap-3">
//               <div className="h-px w-16 bg-[#FF6B1A]" />
//               <span className="font-mono text-[11px] tracking-[0.18em] uppercase text-[#7A8190]">
//                 Est. precision engineering
//               </span>
//             </div>

//             <p className="mt-7 max-w-xl text-lg leading-8 text-[#C9CDD4] md:text-xl">
//               Manufacturing high-performance Busbar Processing, Clinching,
//               Section Bending and Rolling Machines engineered for industrial
//               precision, durability and long-term performance.
//             </p>

//             <div className="mt-10 flex flex-wrap items-center gap-5">
//               <a
//                 href="#contact"
//                 className="group inline-flex items-center gap-2.5 rounded-sm bg-[#FF6B1A] px-7 py-4 font-semibold text-[#0A0E14] transition-all duration-300 hover:bg-[#FF8A4C] hover:shadow-[0_8px_30px_rgba(255,107,26,0.35)]"
//               >
//                 Request Quote
//                 <ArrowRight
//                   size={18}
//                   className="transition-transform group-hover:translate-x-1"
//                 />
//               </a>

//               <a
//                 href="/products"
//                 className="group inline-flex items-center gap-2 font-semibold text-[#E8E2D5] transition-colors hover:text-[#FF8A4C]"
//               >
//                 Explore Products
//                 <ArrowUpRight
//                   size={16}
//                   className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
//                 />
//                 <span className="ml-0.5 h-px w-0 bg-[#FF6B1A] transition-all duration-300 group-hover:w-6" />
//               </a>
//             </div>
//             <div className="mt-16 flex flex-wrap gap-x-8 gap-y-4 border-t border-white/10 pt-6">
//               {[
//                 "Busbar Processing",
//                 "Clinching",
//                 "Section Bending",
//                 "Plate Rolling",
//               ].map((item) => (
//                 <p
//                   key={item}
//                   className="text-sm font-medium text-[#9AA1AC] transition-colors hover:text-[#E8E2D5]"
//                 >
//                   {item}
//                 </p>
//               ))}
//             </div>
//           </div>
//         </div>
//       </div>
//       <div className="absolute right-6 bottom-24 z-20 hidden w-[300px] lg:block xl:right-10">
//         <div className="border border-white/10 bg-[#0D1219]/80 backdrop-blur-md">
//           <div className="flex items-center justify-between border-b border-white/10 px-5 py-3">
//             <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#7A8190]">
//               Featured unit
//             </span>
//             <span className="font-mono text-[10px] tracking-[0.15em] text-[#FF6B1A]">
//               {active.code}
//             </span>
//           </div>

//           <div className="px-5 pt-4">
//             <h4 className="text-base font-semibold text-[#E8E2D5]">
//               {active.title}
//             </h4>
//           </div>

//           <div className="grid grid-cols-3 gap-px bg-white/10 px-5 py-4 mt-1">
//             {active.specs.map((spec) => (
//               <div key={spec.label} className="bg-[#0D1219] px-1">
//                 <p className="font-mono text-lg font-semibold leading-none text-white">
//                   {spec.value}
//                   <span className="ml-0.5 text-xs font-normal text-[#7A8190]">
//                     {spec.unit}
//                   </span>
//                 </p>
//                 <p className="mt-1.5 text-[10px] uppercase tracking-wide text-[#7A8190]">
//                   {spec.label}
//                 </p>
//               </div>
//             ))}
//           </div>

//           {/* Slide indicators doubling as progress — functional, not decorative */}
//           <div className="flex gap-1.5 px-5 pb-5 pt-1">
//             {heroImages.map((item, index) => (
//               <button
//                 key={item.code}
//                 onClick={() => goTo(index)}
//                 aria-label={`Show ${item.title}`}
//                 className="group relative h-[3px] flex-1 overflow-hidden rounded-full bg-white/10"
//               >
//                 {index === currentImage && (
//                   <span
//                     key={progressKey}
//                     className="absolute inset-y-0 left-0 block h-full bg-[#FF6B1A]"
//                     style={{
//                       animation: `hero-progress ${SLIDE_DURATION}ms linear forwards`,
//                     }}
//                   />
//                 )}
//                 {index < currentImage && (
//                   <span className="absolute inset-0 block bg-[#FF6B1A]/40" />
//                 )}
//               </button>
//             ))}
//           </div>
//         </div>
//       </div>

//       <style>{`
//         @keyframes hero-progress {
//           from { width: 0%; }
//           to { width: 100%; }
//         }
//         @media (prefers-reduced-motion: reduce) {
//           [style*="hero-progress"] { animation: none !important; width: 100% !important; }
//         }
//       `}</style>
//     </section>
//   );
// };

// export default Hero;

import { ArrowRight, ArrowUpRight } from "lucide-react";
import { useEffect, useRef, useState, useCallback } from "react";
import gsap from "gsap";

import busbarMachine from "../../assets/Hydromech/Hydraulic Busbar Processing machine.jpg";
import clinchingMachine from "../../assets/Hydromech/Hydraulic Clinching Machine.jpg";
import rollingMachine from "../../assets/Hydromech/Hydro-Mechanical Plate Rolling Machine.jpg";
import sectionBending from "../../assets/Hydromech/Hydraulic Section Bending Machine.jpg";
import punchingStation from "../../assets/Hydromech/Punching Station.jpg";
import shearingStation from "../../assets/Hydromech/Shearing Station.jpg";

const heroImages = [
  {
    image: busbarMachine,
    title: "Busbar Processing Machine",
    code: "BPM-120",
    specs: [
      { label: "Capacity", value: "120", unit: "T" },
      { label: "Stations", value: "3-in-1", unit: "" },
      { label: "Max width", value: "120", unit: "mm" },
    ],
  },
  {
    image: sectionBending,
    title: "Section Bending Machine",
    code: "SBM-300",
    specs: [
      { label: "Capacity", value: "300", unit: "T" },
      { label: "Rolls", value: "3", unit: "" },
      { label: "Max section", value: "200", unit: "mm" },
    ],
  },
  {
    image: punchingStation,
    title: "Punching Station",
    code: "PS-160",
    specs: [
      { label: "Capacity", value: "160", unit: "T" },
      { label: "Stroke rate", value: "45", unit: "/min" },
      { label: "Max thickness", value: "25", unit: "mm" },
    ],
  },
  {
    image: shearingStation,
    title: "Shearing Station",
    code: "SS-200",
    specs: [
      { label: "Capacity", value: "200", unit: "T" },
      { label: "Blade length", value: "3200", unit: "mm" },
      { label: "Max thickness", value: "20", unit: "mm" },
    ],
  },
  {
    image: clinchingMachine,
    title: "Hydraulic Clinching Machine",
    code: "HCM-80",
    specs: [
      { label: "Capacity", value: "80", unit: "T" },
      { label: "Cycle time", value: "3.5", unit: "s" },
      { label: "Throat depth", value: "400", unit: "mm" },
    ],
  },
  {
    image: rollingMachine,
    title: "Plate Rolling Machine",
    code: "PRM-250",
    specs: [
      { label: "Capacity", value: "250", unit: "T" },
      { label: "Rolls", value: "4", unit: "" },
      { label: "Max plate", value: "25", unit: "mm" },
    ],
  },
];

const SLIDE_DURATION = 6000;

const Hero = () => {
  const [currentImage, setCurrentImage] = useState(0);
  const [progressKey, setProgressKey] = useState(0);

  const sectionRef    = useRef(null);
  const carouselRef   = useRef(null);
  const scanLineRef   = useRef(null);
  const badgeRef      = useRef(null);
  const headingRef    = useRef(null);
  const dividerRef    = useRef(null);
  const paraRef       = useRef(null);
  const buttonsRef    = useRef(null);
  const categoryRef   = useRef(null);
  const specPanelRef  = useRef(null);
  const counterRef    = useRef(null);
  const mouseTarget   = useRef({ x: 0, y: 0 });
  const rafRef        = useRef(null);

  // Carousel timer
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % heroImages.length);
      setProgressKey((k) => k + 1);
    }, SLIDE_DURATION);
    return () => clearInterval(timer);
  }, [progressKey]);

  // Entrance animation + scan line, using gsap.context for Strict Mode safety
  useEffect(() => {
    const targets = [
      badgeRef.current, headingRef.current, dividerRef.current,
      paraRef.current, buttonsRef.current, categoryRef.current,
      specPanelRef.current, counterRef.current,
    ];
    if (targets.some((t) => !t)) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const ctx = gsap.context(() => {
      if (prefersReduced) {
        gsap.set(targets, { opacity: 1, clearProps: "all" });
        gsap.set(scanLineRef.current, { display: "none" });
        return;
      }

      // --- Scan line: sweeps top → bottom once, then vanishes ---
      gsap.set(scanLineRef.current, { opacity: 1, y: 0 });
      gsap.to(scanLineRef.current, {
        y: "100vh",
        duration: 1.2,
        ease: "power1.inOut",
        delay: 0.1,
        onComplete: () => {
          if (scanLineRef.current) {
            scanLineRef.current.style.display = "none";
          }
        },
      });

      // --- Entrance sequence ---
      gsap.set(badgeRef.current,     { opacity: 0, y: -20 });
      gsap.set(headingRef.current,   {
        opacity: 0, y: 70, rotateX: 20,
        transformPerspective: 800, transformOrigin: "50% 100%",
      });
      gsap.set(dividerRef.current,   { opacity: 0, scaleX: 0, transformOrigin: "left center" });
      gsap.set(paraRef.current,      { opacity: 0, y: 30 });
      gsap.set(buttonsRef.current,   { opacity: 0, y: 24 });
      gsap.set(categoryRef.current,  { opacity: 0, y: 20 });
      gsap.set(counterRef.current,   { opacity: 0, x: -16 });
      gsap.set(specPanelRef.current, { opacity: 0, x: 60 });

      const tl = gsap.timeline({ delay: 0.3 });

      tl.to(badgeRef.current, { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" })
        .to(headingRef.current, { opacity: 1, y: 0, rotateX: 0, duration: 1, ease: "power4.out" }, "-=0.25")
        .to(dividerRef.current, { opacity: 1, scaleX: 1, duration: 0.6, ease: "power2.inOut" }, "-=0.5")
        .to(paraRef.current, { opacity: 1, y: 0, duration: 0.65, ease: "power2.out" }, "-=0.35")
        .to(buttonsRef.current, { opacity: 1, y: 0, duration: 0.55, ease: "power2.out" }, "-=0.3")
        .to(categoryRef.current, { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" }, "-=0.25")
        .to(counterRef.current, { opacity: 1, x: 0, duration: 0.5, ease: "power2.out" }, "-=0.3")
        .to(specPanelRef.current, { opacity: 1, x: 0, duration: 0.75, ease: "power3.out" }, "-=0.45");
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Cursor parallax — subtle mouse-tracking offset on the background layer
  const handleMouseMove = useCallback((e) => {
    const { innerWidth, innerHeight } = window;
    // Normalise to -1 → +1
    mouseTarget.current = {
      x: (e.clientX / innerWidth  - 0.5) * 2,
      y: (e.clientY / innerHeight - 0.5) * 2,
    };
  }, []);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    let currentX = 0;
    let currentY = 0;

    const animate = () => {
      // Lerp toward target — feels like physical inertia
      currentX += (mouseTarget.current.x - currentX) * 0.04;
      currentY += (mouseTarget.current.y - currentY) * 0.04;

      if (carouselRef.current) {
        // Max 10px shift in any direction
        gsap.set(carouselRef.current, {
          x: currentX * 10,
          y: currentY * 8,
        });
      }

      rafRef.current = requestAnimationFrame(animate);
    };

    rafRef.current = requestAnimationFrame(animate);
    window.addEventListener("mousemove", handleMouseMove, { passive: true });

    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, [handleMouseMove]);

  const goTo = (index) => {
    setCurrentImage(index);
    setProgressKey((k) => k + 1);
  };

  const active = heroImages[currentImage];
  const slideNumber = String(currentImage + 1).padStart(2, "0");
  const totalSlides = String(heroImages.length).padStart(2, "0");

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative min-h-screen pt-[136px] overflow-hidden bg-[#0A0E14]"
    >
      {/* Scan line — sweeps once on load, references CNC/machine calibration */}
      <div
        ref={scanLineRef}
        className="pointer-events-none absolute left-0 top-0 z-30 h-px w-full bg-gradient-to-r from-transparent via-[#FF6B1A]/60 to-transparent"
        style={{ opacity: 0 }}
      />

      {/* Background Carousel — extra scale for parallax headroom */}
      <div ref={carouselRef} className="absolute inset-[-20px]">
        {heroImages.map((item, index) => (
          <div
            key={index}
            className={`absolute inset-0 bg-cover bg-center bg-no-repeat transition-[opacity,transform] duration-[1800ms] ease-out ${
              currentImage === index ? "opacity-100 scale-100" : "opacity-0 scale-105"
            }`}
            style={{ backgroundImage: `url(${item.image})` }}
          />
        ))}
      </div>

      {/* Overlays */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#0A0E14] via-[#0A0E14]/85 to-[#0A0E14]/30" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0A0E14]/90 via-transparent to-[#0A0E14]/40" />
      <div
        className="absolute inset-0 opacity-[0.07] mix-blend-overlay"
        style={{
          backgroundImage:
            "linear-gradient(#C9CDD4 1px, transparent 1px), linear-gradient(90deg, #C9CDD4 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      {/* Content */}
      <div className="relative z-20 flex items-center min-h-[calc(100vh-136px)]">
        <div className="max-w-7xl mx-auto px-6 w-full">
          <div className="max-w-2xl">

            <div ref={badgeRef} className="inline-flex items-center gap-2.5 rounded-sm border border-[#FF6B1A]/30 bg-[#FF6B1A]/[0.08] px-3.5 py-1.5">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#FF6B1A] opacity-75 motion-reduce:animate-none" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#FF6B1A]" />
              </span>
              <span className="font-mono text-[11px] tracking-[0.18em] uppercase text-[#FF8A4C]">
                Trusted Industrial Manufacturer
              </span>
            </div>

            <h1
              ref={headingRef}
              className="mt-7 text-[3.25rem] leading-[0.95] tracking-tight text-[#E8E2D5] md:text-7xl xl:text-[5.5rem]"
            >
              <span className="font-light">Metal Forming</span>
              <span className="block font-black text-white">
                Machinery<span className="text-[#FF6B1A]">.</span>
              </span>
            </h1>

            <div ref={dividerRef} className="mt-7 flex items-center gap-3">
              <div className="h-px w-16 bg-[#FF6B1A]" />
              <span className="font-mono text-[11px] tracking-[0.18em] uppercase text-[#7A8190]">
                Est. precision engineering
              </span>
            </div>

            <p ref={paraRef} className="mt-7 max-w-xl text-lg leading-8 text-[#C9CDD4] md:text-xl">
              Manufacturing high-performance Busbar Processing, Clinching,
              Section Bending and Rolling Machines engineered for industrial
              precision, durability and long-term performance.
            </p>

            <div ref={buttonsRef} className="mt-10 flex flex-wrap items-center gap-5">
              <a
                href="#contact"
                className="group inline-flex items-center gap-2.5 rounded-sm bg-[#FF6B1A] px-7 py-4 font-semibold text-[#0A0E14] transition-all duration-300 hover:bg-[#FF8A4C] hover:shadow-[0_8px_30px_rgba(255,107,26,0.35)]"
              >
                Request Quote
                <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
              </a>
              <a
                href="/products"
                className="group inline-flex items-center gap-2 font-semibold text-[#E8E2D5] transition-colors hover:text-[#FF8A4C]"
              >
                Explore Products
                <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                <span className="ml-0.5 h-px w-0 bg-[#FF6B1A] transition-all duration-300 group-hover:w-6" />
              </a>
            </div>

            <div ref={categoryRef} className="mt-16 flex flex-wrap gap-x-8 gap-y-4 border-t border-white/10 pt-6">
              {["Busbar Processing", "Clinching", "Section Bending", "Plate Rolling"].map((item) => (
                <p key={item} className="text-sm font-medium text-[#9AA1AC] transition-colors hover:text-[#E8E2D5]">
                  {item}
                </p>
              ))}
            </div>

          </div>
        </div>
      </div>

      {/* Slide counter — bottom left, precision-instrument style */}
      <div
        ref={counterRef}
        className="absolute bottom-24 left-6 z-20 hidden lg:block xl:left-10"
      >
        <div className="flex items-center gap-3">
          <span className="font-mono text-4xl font-black text-white/20 leading-none select-none">
            {slideNumber}
          </span>
          <div className="flex flex-col gap-1">
            <div className="h-px w-8 bg-white/20" />
            <span className="font-mono text-[10px] tracking-[0.15em] text-[#7A8190]">
              / {totalSlides}
            </span>
          </div>
        </div>
      </div>

      {/* Spec panel */}
      <div
        ref={specPanelRef}
        className="absolute right-6 bottom-24 z-20 hidden w-[300px] lg:block xl:right-10"
      >
        <div className="border border-white/10 bg-[#0D1219]/80 backdrop-blur-md">
          <div className="flex items-center justify-between border-b border-white/10 px-5 py-3">
            <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#7A8190]">Featured unit</span>
            <span className="font-mono text-[10px] tracking-[0.15em] text-[#FF6B1A]">{active.code}</span>
          </div>
          <div className="px-5 pt-4">
            <h4 className="text-base font-semibold text-[#E8E2D5]">{active.title}</h4>
          </div>
          <div className="grid grid-cols-3 gap-px bg-white/10 px-5 py-4 mt-1">
            {active.specs.map((spec) => (
              <div key={spec.label} className="bg-[#0D1219] px-1">
                <p className="font-mono text-lg font-semibold leading-none text-white">
                  {spec.value}
                  <span className="ml-0.5 text-xs font-normal text-[#7A8190]">{spec.unit}</span>
                </p>
                <p className="mt-1.5 text-[10px] uppercase tracking-wide text-[#7A8190]">{spec.label}</p>
              </div>
            ))}
          </div>
          <div className="flex gap-1.5 px-5 pb-5 pt-1">
            {heroImages.map((item, index) => (
              <button
                key={item.code}
                onClick={() => goTo(index)}
                aria-label={`Show ${item.title}`}
                className="group relative h-[3px] flex-1 overflow-hidden rounded-full bg-white/10"
              >
                {index === currentImage && (
                  <span
                    key={progressKey}
                    className="absolute inset-y-0 left-0 block h-full bg-[#FF6B1A]"
                    style={{ animation: `hero-progress ${SLIDE_DURATION}ms linear forwards` }}
                  />
                )}
                {index < currentImage && (
                  <span className="absolute inset-0 block bg-[#FF6B1A]/40" />
                )}
              </button>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes hero-progress {
          from { width: 0%; }
          to   { width: 100%; }
        }
        @media (prefers-reduced-motion: reduce) {
          [style*="hero-progress"] { animation: none !important; width: 100% !important; }
        }
      `}</style>
    </section>
  );
};

export default Hero;