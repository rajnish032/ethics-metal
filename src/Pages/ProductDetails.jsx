import { useParams, Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, Phone, CheckCircle2 } from "lucide-react";
import { products } from "../productData/products.js";

const SpecTable = ({ table }) => (
  <div className="border border-white/10 bg-[#0A0E14]">
    {table.label && (
      <div className="border-b border-white/10 px-5 py-3">
        <span className="font-mono text-[11px] tracking-[0.18em] uppercase text-[#FF8A4C]">
          {table.label}
        </span>
      </div>
    )}

    <div className="overflow-x-auto">
      <table className="w-full text-left text-sm">
        <thead>
          <tr className="border-b border-white/10">
            {table.columns.map((col) => (
              <th
                key={col}
                className="whitespace-nowrap px-5 py-3 font-mono text-[10px] tracking-[0.12em] uppercase text-[#7A8190]"
              >
                {col}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {table.rows.map((row, rowIndex) => (
            <tr
              key={rowIndex}
              className="border-b border-white/5 last:border-0"
            >
              {row.map((cell, cellIndex) => (
                <td
                  key={cellIndex}
                  className={`whitespace-nowrap px-5 py-3 ${
                    cellIndex === 0
                      ? "font-medium text-[#E8E2D5]"
                      : "font-mono text-[#C9CDD4]"
                  }`}
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);

const ProductDetail = () => {
  const { slug } = useParams();
  const product = products.find((item) => item.slug === slug);

  if (!product) {
    return (
      <section className="flex min-h-[60vh] flex-col items-center justify-center bg-[#0A0E14] px-6 text-center">
        <span className="font-mono text-[11px] tracking-[0.18em] uppercase text-[#FF8A4C]">
          404
        </span>
        <h1 className="mt-4 text-3xl font-bold text-[#E8E2D5]">
          We don't have a machine at this address
        </h1>
        <p className="mt-3 max-w-md text-[#9AA1AC]">
          The product you're looking for may have been renamed or removed.
          Browse the full catalog instead.
        </p>
        <Link
          to="/products"
          className="mt-8 inline-flex items-center gap-2 border border-white/15 px-7 py-3.5 font-semibold text-[#E8E2D5] transition hover:border-[#FF6B1A]/40 hover:text-[#FF8A4C]"
        >
          <ArrowLeft size={18} />
          Back to all products
        </Link>
      </section>
    );
  }

  const { details } = product;
  const currentIndex = products.findIndex((item) => item.slug === slug);
  const nextProduct = products[(currentIndex + 1) % products.length];

  return (
    <section className="bg-[#0A0E14] pb-28 pt-32 mt-10">
      <div className="max-w-7xl mx-auto px-6">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 font-mono text-sm text-[#7A8190]">
          <Link to="/" className="transition-colors hover:text-[#C9CDD4]">
            Home
          </Link>
          <span className="text-[#FF6B1A]">/</span>
          <Link
            to="/products"
            className="transition-colors hover:text-[#C9CDD4]"
          >
            Products
          </Link>
          <span className="text-[#FF6B1A]">/</span>
          <span className="text-[#C9CDD4]">{product.title}</span>
        </div>

        {/* Header */}
        <div className="mt-10 grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:items-start">
 
          <div className="relative border border-white/10 bg-[#0D1219]">
            <div
              className="absolute inset-0 opacity-[0.06] mix-blend-overlay pointer-events-none"
              style={{
                backgroundImage:
                  "linear-gradient(#C9CDD4 1px, transparent 1px), linear-gradient(90deg, #C9CDD4 1px, transparent 1px)",
                backgroundSize: "40px 40px",
              }}
            />
            <span className="absolute top-5 left-5 font-mono text-xs font-bold text-[#FF6B1A]">
              {product.id}
            </span>
            <img
              src={product.image}
              alt={product.title}
              className="relative h-[420px] w-full object-contain p-10"
            />
          </div>

          {/* Summary */}
          <div>
            {details.model && (
              <span className="inline-flex items-center gap-2.5 rounded-sm border border-[#FF6B1A]/30 bg-[#FF6B1A]/[0.08] px-3.5 py-1.5 font-mono text-[11px] tracking-[0.18em] uppercase text-[#FF8A4C]">
                Model {details.model}
              </span>
            )}

            <h1 className="mt-6 text-4xl font-black leading-[1.05] text-[#E8E2D5] md:text-5xl">
              {product.title}
            </h1>

            <p className="mt-3 text-lg text-[#FF8A4C]">{details.tagline}</p>

            <p className="mt-6 text-[#9AA1AC] leading-8">
              {details.overview}
            </p>

            {details.capacityNote && (
              <div className="mt-8 flex items-start gap-3 border-l-2 border-[#FF6B1A] bg-[#FF6B1A]/[0.06] px-5 py-4">
                <p className="font-mono text-sm text-[#C9CDD4]">
                  {details.capacityNote}
                </p>
              </div>
            )}

            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                to="/contactus"
                className="group inline-flex items-center gap-2.5 rounded-sm bg-[#FF6B1A] px-7 py-4 font-semibold text-[#0A0E14] transition-all duration-300 hover:bg-[#FF8A4C] hover:shadow-[0_8px_30px_rgba(255,107,26,0.35)]"
              >
                Request Quote
                <ArrowRight
                  size={18}
                  className="transition-transform group-hover:translate-x-1"
                />
              </Link>

              <a
                href="tel:+919738371651"
                className="inline-flex items-center gap-2.5 border border-white/15 px-7 py-4 font-semibold text-[#E8E2D5] transition hover:border-[#FF6B1A]/40 hover:text-[#FF8A4C]"
              >
                <Phone size={18} />
                +91 97383 71651
              </a>
            </div>
          </div>
        </div>

        {/* Features */}
        {details.featureGroups.length > 0 && (
          <div className="mt-20">
            <span className="font-mono text-[11px] tracking-[0.18em] uppercase text-[#7A8190]">
              Features
            </span>

            <div className="mt-6 grid gap-px bg-white/10 border border-white/10 md:grid-cols-2">
              {details.featureGroups.map((group) => (
                <div key={group.label} className="bg-[#0D1219] p-8">
                  {details.featureGroups.length > 1 && (
                    <h3 className="text-lg font-bold text-[#E8E2D5]">
                      {group.label}
                    </h3>
                  )}
                  <ul
                    className={`space-y-3 ${
                      details.featureGroups.length > 1 ? "mt-4" : ""
                    }`}
                  >
                    {group.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-3 text-[#9AA1AC] leading-7"
                      >
                        <CheckCircle2
                          size={18}
                          className="mt-0.5 shrink-0 text-[#FF6B1A]"
                        />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        )}

        {details.specTables.length > 0 && (
          <div className="mt-20">
            <span className="font-mono text-[11px] tracking-[0.18em] uppercase text-[#7A8190]">
              Specifications
            </span>

            <div className="mt-6 space-y-6">
              {details.specTables.map((table, index) => (
                <SpecTable key={index} table={table} />
              ))}
            </div>
          </div>
        )}

        
      </div>
    </section>
  );
};

export default ProductDetail;