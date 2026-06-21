import {
  Mail,
  Phone,
  MapPin,
  Upload,
  ArrowRight,
} from "lucide-react";

import contactBanner from "../assets/contactus_banner.jpg";
import { Link } from "react-router-dom";

const contactDetails = [
  {
    icon: Mail,
    label: "Email Address",
    value: "hydromechengineer@gmail.com",
  },
  {
    icon: Phone,
    label: "Phone Number",
    value: "+91 97383 71651",
  },
  {
    icon: MapPin,
    label: "Office Address",
    value: (
      <>
        Bangalore,
        <br />
        Karnataka, India
      </>
    ),
  },
];

const fields = [
  { type: "text", placeholder: "Enter Your Name" },
  { type: "text", placeholder: "Enter Company Name" },
  { type: "text", placeholder: "Enter Phone Number" },
  { type: "email", placeholder: "Enter Email" },
  { type: "text", placeholder: "Enter Product Name" },
  { type: "text", placeholder: "Enter City Name" },
];

const inputClasses =
  "h-14 border border-white/15 bg-[#0A0E14] px-5 text-[#E8E2D5] placeholder:text-[#7A8190] outline-none transition-colors focus:border-[#FF6B1A]";

const Contact = () => {
  return (
    <div className="bg-[#0D1219]">
      {/* Contact Hero */}
      <section className="relative mt-10 pt-24 h-[450px] overflow-hidden">
        <img
          src={contactBanner}
          alt="Contact Banner"
          className="absolute inset-0 h-full w-full object-cover"
        />

        <div className="absolute inset-0 bg-[#0A0E14]/70" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0D1219] via-[#0A0E14]/30 to-transparent" />

        <div className="relative z-10 h-full flex items-center">
          <div className="max-w-7xl mx-auto px-6 w-full">
            <span className="inline-flex items-center gap-2.5 rounded-sm border border-[#FF6B1A]/30 bg-[#FF6B1A]/[0.08] px-3.5 py-1.5 font-mono text-[11px] tracking-[0.18em] uppercase text-[#FF8A4C]">
              Get In Touch
            </span>

            <h1 className="mt-6 text-5xl md:text-7xl font-bold text-[#E8E2D5]">
              Contact Us
            </h1>

            <div className="mt-6 flex items-center gap-2 font-mono text-sm">
  <Link
    to="/"
    className="text-[#7A8190] transition hover:text-white"
  >
    Home
  </Link>

  <span className="text-[#FF6B1A]">/</span>

  <span className="text-[#C9CDD4]">
    Contact Us
  </span>
</div>
          </div>
        </div>
      </section>

      {/* Contact Cards */}
      <section className="relative bg-[#0D1219] pb-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-px bg-white/10 -mt-20 relative z-20 border border-white/10">
            {contactDetails.map(({ icon: Icon, label, value }) => (
              <div
                key={label}
                className="bg-[#0D1219] p-10 text-center"
              >
                <div className="mx-auto h-20 w-20 rounded-full border border-[#FF6B1A]/30 bg-[#FF6B1A]/[0.08] flex items-center justify-center">
                  <Icon size={32} className="text-[#FF6B1A]" />
                </div>

                <h3 className="mt-8 text-2xl font-bold text-[#E8E2D5]">
                  {label}
                </h3>

                <p className="mt-4 text-[#9AA1AC] leading-7">
                  {value}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quote Form */}
      <section className="bg-[#0D1219] py-10">
        <div className="max-w-6xl mx-auto px-6">
          <div className="bg-[#0A0E14] border border-white/10 p-8 md:p-14">
            <div className="border-l-4 border-[#FF6B1A] pl-4">
              <h2 className="text-4xl font-bold text-[#E8E2D5]">
                Get A Quote
              </h2>
            </div>

            <form className="mt-12">
              <div className="grid md:grid-cols-2 gap-6">
                {fields.map((field) => (
                  <input
                    key={field.placeholder}
                    type={field.type}
                    placeholder={field.placeholder}
                    className={inputClasses}
                  />
                ))}
              </div>

              <textarea
                rows="6"
                placeholder="Drop Your Message Here"
                className={`w-full ${inputClasses} h-auto p-5 mt-6 resize-none`}
              />

              {/* Upload */}
              <div className="mt-8">
                <label className="block text-xl font-semibold text-[#E8E2D5] mb-4">
                  Upload File
                </label>

                <label className="flex items-center gap-3 border border-white/15 bg-[#0A0E14] p-4 cursor-pointer text-[#C9CDD4] transition-colors hover:border-[#FF6B1A]">
                  <Upload size={20} />
                  <span>Choose File</span>

                  <input
                    type="file"
                    className="hidden"
                  />
                </label>
              </div>

              {/* Submit */}
              <div className="mt-10 flex justify-end">
                <button
                  type="submit"
                  className="
                    group
                    bg-[#FF6B1A]
                    hover:bg-[#FF8A4C]
                    text-[#0A0E14]
                    px-12
                    py-4
                    font-semibold
                    flex
                    items-center
                    gap-2
                    transition
                  "
                >
                  SUBMIT

                  <ArrowRight
                    size={18}
                    className="group-hover:translate-x-1 transition"
                  />
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* Map */}
      <section className="relative">
        <div className="absolute inset-0 pointer-events-none border-y border-white/10 z-10" />
        <div className="relative grayscale-[0.4] contrast-[1.1] brightness-[0.85] hover:grayscale-0 hover:brightness-100 transition-[filter] duration-500">
          <iframe
            title="Google Map"
            src="https://maps.google.com/maps?q=Bangalore&t=&z=13&ie=UTF8&iwloc=&output=embed"
            className="w-full h-[500px] block"
            loading="lazy"
          />
        </div>
      </section>
    </div>
  );
};

export default Contact;