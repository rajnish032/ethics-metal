import {
  Phone,
  Mail,
} from "lucide-react";

import {
  FaFacebookF,
  FaLinkedinIn,
  FaYoutube,
} from "react-icons/fa";

import { Link } from "react-router-dom";
import { HashLink } from "react-router-hash-link";

import logo from "../assets/ETHICS METAL 2026 LOGO (1).png";

const quickLinks = [
  { name: "Home", href: "/", type: "route" },
  { name: "About", href: "/#about", type: "hash" },
  { name: "Products", href: "/products", type: "route" },
  { name: "Features", href: "/#features", type: "hash" },
  { name: "Contact", href: "/contactus", type: "route" },
];

const products = [
  "Busbar Processing Machine",
  "Busbar Bending Machine",
  "Busbar Punching Machine",
  "Hydraulic Clinching Machine",
  "Section Bending Machine",
  "Plate Rolling Machine",
];

const socials = [
  { Icon: FaFacebookF, label: "Facebook", href: "#" },
  { Icon: FaLinkedinIn, label: "LinkedIn", href: "#" },
  { Icon: FaYoutube, label: "YouTube", href: "#" },
];

const Footer = () => {
  return (
    <footer className="relative overflow-hidden bg-[#0A0E14] text-[#E8E2D5]">

      {/* Watermark */}
      <div className="absolute right-0 bottom-0 text-[220px] font-black text-white/[0.03] leading-none pointer-events-none select-none">
        ETHICS
      </div>
      <div className="max-w-7xl mx-auto px-6">

        <div className="py-24 border-b border-white/10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">

            {/* Left */}
            <div>
              <img
                src={logo}
                alt="Ethics Metal"
                className="h-20 object-contain"
              />

              <h2 className="mt-10 text-4xl md:text-6xl font-black leading-tight">
                Precision Machinery
                <span className="block text-[#FF6B1A]">
                  Built For Industry
                </span>
              </h2>

              <p className="mt-8 max-w-2xl text-lg leading-8 text-[#9AA1AC]">
                Ethics Metal Forming Machinery delivers advanced
                industrial solutions including Busbar Processing,
                Clinching, Section Bending and Plate Rolling Machines
                engineered for performance and reliability.
              </p>
            </div>

            {/* Map */}
            <div>
              <div className="overflow-hidden border border-white/10 bg-[#0D1219] p-2">
                <div className="grayscale-[0.4] contrast-[1.1] brightness-[0.85] hover:grayscale-0 hover:brightness-100 transition-[filter] duration-500">
                  <iframe
                    title="Ethics Metal Location"
                    src="https://maps.google.com/maps?q=Bangalore&t=&z=12&ie=UTF8&iwloc=&output=embed"
                    className="h-[420px] w-full block"
                    loading="lazy"
                  />
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* Middle */}
        <div className="py-20 grid md:grid-cols-3 gap-14">

          {/* Products */}
          <div>
            <h3 className="font-mono text-[11px] tracking-[0.2em] uppercase text-[#7A8190]">
              Products
            </h3>

            <ul className="mt-8 space-y-4 text-[#9AA1AC]">
              {products.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          {/* Links */}
          <div>
            <h3 className="font-mono text-[11px] tracking-[0.2em] uppercase text-[#7A8190]">
              Quick Links
            </h3>

            <ul className="mt-8 space-y-4">
              {quickLinks.map((link) =>
                link.type === "hash" ? (
                  <li key={link.name}>
                    <HashLink
                      smooth
                      to={link.href}
                      className="inline-block text-[#9AA1AC] transition hover:translate-x-2 hover:text-[#FF8A4C]"
                    >
                      {link.name}
                    </HashLink>
                  </li>
                ) : (
                  <li key={link.name}>
                    <Link
                      to={link.href}
                      className="inline-block text-[#9AA1AC] transition hover:translate-x-2 hover:text-[#FF8A4C]"
                    >
                      {link.name}
                    </Link>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-mono text-[11px] tracking-[0.2em] uppercase text-[#7A8190]">
              Contact
            </h3>

            <div className="mt-8 space-y-6">

              <div className="flex gap-4">
                <Phone
                  size={20}
                  className="text-[#FF6B1A] mt-1"
                />

                <div>
                  <p className="text-[#7A8190] text-sm">
                    Call Us
                  </p>

                  <p className="text-[#E8E2D5]">
                    +91 97383 71651
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <Mail
                  size={20}
                  className="text-[#FF6B1A] mt-1"
                />

                <div>
                  <p className="text-[#7A8190] text-sm">
                    Email
                  </p>

                  <p className="text-[#E8E2D5] break-all">
                    hydromechengineer@gmail.com
                  </p>
                </div>
              </div>

            </div>
          </div>

        </div>

        {/* Bottom */}
        <div className="border-t border-white/10 py-8">

          <div className="flex flex-col lg:flex-row items-center justify-between gap-6">

            <p className="text-[#7A8190] text-sm">
              © 2026 Ethics Metal Forming Machinery.
              All Rights Reserved.
            </p>

            <div className="flex items-center gap-4">
              {socials.map(({ Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="h-10 w-10 rounded-full border border-white/10 flex items-center justify-center text-[#E8E2D5] transition hover:bg-[#FF6B1A] hover:border-[#FF6B1A] hover:text-[#0A0E14]"
                >
                  <Icon />
                </a>
              ))}
            </div>

          </div>

        </div>

      </div>
    </footer>
  );
};

export default Footer;