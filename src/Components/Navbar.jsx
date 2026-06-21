import { useEffect, useState } from "react";
import { Menu, X, Phone, Mail } from "lucide-react";
import logo from "../assets/ETHICS METAL 2026 LOGO (1).png";
import { Link, useLocation } from "react-router-dom";
import { HashLink } from "react-router-hash-link";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  const location = useLocation();

  const navLinks = [
    {
      name: "Products",
      href: "/products",
      type: "route",
    },
    {
      name: "About",
      href: "/#about",
      section: "about",
      type: "hash",
    },
    {
      name: "Features",
      href: "/#features",
      section: "features",
      type: "hash",
    },
    {
      name: "Contact",
      href: "/contactus",
      type: "route",
    },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    if (location.pathname !== "/") return;

    const sections = ["hero", "about", "features"];

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        threshold: 0.4,
        rootMargin: "-120px 0px -40% 0px",
      }
    );

    sections.forEach((id) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, [location.pathname]);

  const isActive = (link) => {
    if (link.type === "route") {
      return location.pathname === link.href;
    }

    return (
      location.pathname === "/" &&
      activeSection === link.section
    );
  };

  return (
    <>
      {/* Top Bar */}
      <div className="hidden md:block fixed top-0 left-0 right-0 z-[60] h-10 bg-[#190a6f] border-b border-white/10">
        <div className="max-w-7xl mx-auto h-full px-6 flex items-center justify-between text-sm text-[#C9CDD4]">
          <div className="flex items-center gap-6">
            <a
              href="tel:+919738371651"
              className="flex items-center gap-2 transition-colors hover:text-[#FF8A4C]"
            >
              <Phone size={14} className="text-[#FF6B1A]" />
              <span>+91 97383 71651</span>
            </a>

            <a
              href="mailto:hydromechengineer@gmail.com"
              className="flex items-center gap-2 transition-colors hover:text-[#FF8A4C]"
            >
              <Mail size={14} className="text-[#FF6B1A]" />
              <span>hydromechengineer@gmail.com</span>
            </a>
          </div>

          <span className="hidden lg:block font-mono text-[11px] tracking-[0.15em] uppercase text-[#7A8190]">
            Precision Sheet Metal Machinery Solutions
          </span>
        </div>
      </div>

      {/* Navbar */}
      <header
        className={`fixed left-0 right-0 z-50 top-10 transition-all duration-500 ${
          scrolled
            ? "bg-[#0A0E14]/95 backdrop-blur-xl border-b border-white/10"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="h-24 flex items-center justify-between">
            {/* Logo */}
            <Link to="/" className="flex items-center">
              <img
                src={logo}
                alt="Ethics Metal"
                className={`w-auto object-contain transition-all duration-300 ${
                  scrolled ? "h-14" : "h-16 lg:h-20"
                }`}
              />
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-10">
              {navLinks.map((link) => {
                const active = isActive(link);

                const classes = `relative font-medium transition-all duration-300 group ${
                  active
                    ? "text-[#FF6B1A]"
                    : "text-[#E8E2D5] hover:text-[#FF8A4C]"
                }`;

                return link.type === "hash" ? (
                  <HashLink
                    smooth
                    key={link.name}
                    to={link.href}
                    className={classes}
                  >
                    {link.name}

                    <span
                      className={`absolute -bottom-2 left-0 h-0.5 bg-[#FF6B1A] transition-all duration-300 ${
                        active ? "w-full" : "w-0 group-hover:w-full"
                      }`}
                    />
                  </HashLink>
                ) : (
                  <Link
                    key={link.name}
                    to={link.href}
                    className={classes}
                  >
                    {link.name}

                    <span
                      className={`absolute -bottom-2 left-0 h-0.5 bg-[#FF6B1A] transition-all duration-300 ${
                        active ? "w-full" : "w-0 group-hover:w-full"
                      }`}
                    />
                  </Link>
                );
              })}
            </nav>

            {/* CTA */}
            <div className="hidden lg:block">
              <Link
                to="/contactus"
                className="rounded-sm px-6 py-3 font-semibold bg-[#FF6B1A] text-[#0A0E14] transition-all duration-300 hover:bg-[#FF8A4C]"
              >
                Get Quote
              </Link>
            </div>

            {/* Mobile Toggle */}
            <button
              className="lg:hidden text-[#E8E2D5] transition-colors hover:text-[#FF8A4C]"
              onClick={() => setIsOpen(!isOpen)}
              aria-label={isOpen ? "Close menu" : "Open menu"}
            >
              {isOpen ? <X size={30} /> : <Menu size={30} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <div
          className={`lg:hidden overflow-hidden transition-all duration-300 ${
            isOpen ? "max-h-[500px]" : "max-h-0"
          }`}
        >
          <div className="bg-[#0A0E14]/98 backdrop-blur-xl border-t border-white/10">
            <div className="flex flex-col px-6 py-4">
              {navLinks.map((link) => {
                const active = isActive(link);

                return link.type === "hash" ? (
                  <HashLink
                    smooth
                    key={link.name}
                    to={link.href}
                    onClick={() => setIsOpen(false)}
                    className={`py-4 border-b border-white/10 font-medium ${
                      active ? "text-[#FF6B1A]" : "text-[#C9CDD4]"
                    }`}
                  >
                    {link.name}
                  </HashLink>
                ) : (
                  <Link
                    key={link.name}
                    to={link.href}
                    onClick={() => setIsOpen(false)}
                    className={`py-4 border-b border-white/10 font-medium ${
                      active ? "text-[#FF6B1A]" : "text-[#C9CDD4]"
                    }`}
                  >
                    {link.name}
                  </Link>
                );
              })}

              <Link
                to="/contactus"
                onClick={() => setIsOpen(false)}
                className="mt-5 bg-[#FF6B1A] text-[#0A0E14] py-3 rounded-sm font-semibold text-center"
              >
                Get Quote
              </Link>
            </div>
          </div>
        </div>
      </header>
    </>
  );
};

export default Navbar;