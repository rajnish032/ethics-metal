
import { ArrowRight } from "lucide-react";
import { products } from "../productData/products.js";
import { Link } from "react-router-dom";
import productBanner from "../assets/productbanner.jpg"

const ProductsPage = () => {
  return (
    <section className="bg-[#0A0E14] min-h-screen">
        <section className="relative mt-10 pt-24 h-[450px] overflow-hidden">
                <img
                  src={productBanner}
                  alt="Contact Banner"
                  className="absolute inset-0 h-full w-full object-cover"
                />

                <div className="absolute inset-0 bg-[#0A0E14]/70" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0E14] via-[#0A0E14]/30 to-transparent" />

                <div className="relative z-10 h-full flex items-center">
                  <div className="max-w-7xl mx-auto px-6 w-full">
                    <span className="inline-flex items-center gap-2.5 rounded-sm border border-[#FF6B1A]/30 bg-[#FF6B1A]/[0.08] px-3.5 py-1.5 font-mono text-[11px] tracking-[0.18em] uppercase text-[#FF8A4C]">
                      Full Catalog
                    </span>

                    <h1 className="mt-6 text-5xl md:text-7xl font-bold text-[#E8E2D5]">
                      Our Machinery Range
                    </h1>

                    <div className="mt-6 flex items-center gap-2 font-mono text-sm text-[#7A8190]">
  <Link
    to="/"
    className="transition hover:text-white"
  >
    Home
  </Link>

  <span className="text-[#FF6B1A]">/</span>

  <span className="text-[#C9CDD4]">
    Products
  </span>
</div>
                  </div>
                </div>
              </section>

      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-6">
          {products.map((product) => (
            <div
              key={product.id}
              className="group border border-white/10 overflow-hidden bg-[#0D1219] transition-all duration-300 hover:border-white/20 hover:-translate-y-1"
            >
              <div className="relative bg-[#0D1219] p-5 border-b border-white/10">
                <div
                  className="absolute inset-0 opacity-[0.06] mix-blend-overlay pointer-events-none"
                  style={{
                    backgroundImage:
                      "linear-gradient(#C9CDD4 1px, transparent 1px), linear-gradient(90deg, #C9CDD4 1px, transparent 1px)",
                    backgroundSize: "32px 32px",
                  }}
                />

                <span className="absolute top-4 left-4 font-mono text-xs font-bold text-[#FF6B1A]">
                  {product.id}
                </span>

                <img
                  src={product.image}
                  alt={product.title}
                  className="relative h-44 w-full object-contain transition duration-500 group-hover:scale-105"
                />
              </div>

              <div className="p-5">
                <h3 className="font-semibold text-[#E8E2D5]">
                  {product.title}
                </h3>

                <p className="mt-3 text-sm text-[#9AA1AC] leading-6">
                  {product.description}
                </p>

                <Link
                  to={`/products/${product.slug}`}
                  className="group/btn mt-4 inline-flex items-center gap-2 text-sm font-medium text-[#E8E2D5] transition-colors hover:text-[#FF8A4C]"
                >
                  View Product
                  <ArrowRight
                    size={14}
                    className="transition-transform group-hover/btn:translate-x-1"
                  />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductsPage;