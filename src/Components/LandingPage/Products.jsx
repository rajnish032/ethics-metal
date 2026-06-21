// import { ArrowRight, ArrowUpRight } from "lucide-react";
// import { products } from "../../productData/products.js";
// import { Link } from "react-router-dom";

// const Products = () => {
//   const featured = products[0];
//   const remainingProducts = products.slice(1, 5);

//   return (
//     <section
//       id="products"
//       className="bg-[#0A0E14] py-28 overflow-hidden"
//     >
//       <div className="max-w-7xl mx-auto px-6">
//         <div className="max-w-3xl">
//           <span className="inline-flex items-center gap-2.5 rounded-sm border border-[#FF6B1A]/30 bg-[#FF6B1A]/[0.08] px-3.5 py-1.5 font-mono text-[11px] tracking-[0.18em] uppercase text-[#FF8A4C]">
//             Our Products
//           </span>

//           <h2 className="mt-6 text-4xl md:text-5xl font-bold text-[#E8E2D5]">
//             Industrial Machinery Built For Performance
//           </h2>

//           <p className="mt-6 text-lg leading-8 text-[#9AA1AC]">
//             Explore our complete range of sheet metal forming
//             machinery engineered for precision, efficiency and
//             reliability.
//           </p>
//         </div>

//         <div className="mt-20 grid lg:grid-cols-[1.1fr_1fr] gap-8">
//           <div className="group border border-white/10 bg-[#0D1219] overflow-hidden transition-all duration-500 hover:border-white/20">
//             <div className="relative bg-[#0D1219] p-8">
//               <div
//                 className="absolute inset-0 opacity-[0.06] mix-blend-overlay pointer-events-none"
//                 style={{
//                   backgroundImage:
//                     "linear-gradient(#C9CDD4 1px, transparent 1px), linear-gradient(90deg, #C9CDD4 1px, transparent 1px)",
//                   backgroundSize: "48px 48px",
//                 }}
//               />
//               <img
//                 src={featured.image}
//                 alt={featured.title}
//                 className="relative h-[340px] w-full object-contain transition duration-500 group-hover:scale-105"
//               />
//             </div>

//             <div className="border-t border-white/10 p-8">
//               <span className="font-mono text-[11px] tracking-[0.18em] uppercase text-[#FF8A4C]">
//                 Featured Product
//               </span>

//               <h3 className="mt-3 text-3xl font-bold text-[#E8E2D5]">
//                 {featured.title}
//               </h3>

//               <p className="mt-4 text-[#9AA1AC] leading-7">
//                 {featured.description}
//               </p>

//               <button className="group/btn mt-6 inline-flex items-center gap-2 font-semibold text-[#E8E2D5] transition-colors hover:text-[#FF8A4C]">
//                 Learn More
//                 <ArrowRight
//                   size={18}
//                   className="transition-transform group-hover/btn:translate-x-1"
//                 />
//               </button>
//             </div>
//           </div>

//           <div className="grid sm:grid-cols-2 gap-6">
//             {remainingProducts.map((product) => (
//               <div
//                 key={product.id}
//                 className="group border border-white/10 bg-[#0D1219] overflow-hidden transition-all duration-300 hover:border-white/20 hover:-translate-y-1"
//               >
//                 <div className="relative bg-[#0D1219] p-4 border-b border-white/10">
//                   <span className="absolute top-4 left-4 font-mono text-xs font-bold text-[#FF6B1A]">
//                     {product.id}
//                   </span>

//                   <img
//                     src={product.image}
//                     alt={product.title}
//                     className="h-40 w-full object-contain transition duration-500 group-hover:scale-105"
//                   />
//                 </div>

//                 <div className="p-5">
//                   <h3 className="font-semibold text-[#E8E2D5] leading-6">
//                     {product.title}
//                   </h3>

//                   <p className="mt-2 text-sm text-[#9AA1AC] leading-6">
//                     {product.description}
//                   </p>

//                   <button className="group/btn mt-4 inline-flex items-center gap-2 text-sm font-medium text-[#E8E2D5] transition-colors hover:text-[#FF8A4C]">
//                     View Details
//                     <ArrowRight
//                       size={14}
//                       className="transition-transform group-hover/btn:translate-x-1"
//                     />
//                   </button>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>

//         <div className="mt-10 flex justify-center">
//           <Link
//             to="/products"
//             className="group inline-flex items-center gap-2 border border-white/15 px-8 py-4 font-semibold text-[#E8E2D5] transition hover:border-[#FF6B1A]/40 hover:text-[#FF8A4C]"
//           >
//             View All Products
//             <ArrowUpRight
//               size={18}
//               className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
//             />


//           </Link>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Products;

import { ArrowRight, ArrowUpRight } from "lucide-react";
import { products } from "../../productData/products.js";
import { Link } from "react-router-dom";

const Products = () => {
  const featured = products[0];
  const remainingProducts = products.slice(1, 5);

  return (
    <section
      id="products"
      className="bg-[#0A0E14] py-28 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="max-w-3xl">
          <span className="inline-flex items-center gap-2.5 rounded-sm border border-[#FF6B1A]/30 bg-[#FF6B1A]/[0.08] px-3.5 py-1.5 font-mono text-[11px] tracking-[0.18em] uppercase text-[#FF8A4C]">
            Our Products
          </span>

          <h2 className="mt-6 text-4xl md:text-5xl font-bold text-[#E8E2D5]">
            Industrial Machinery Built For Performance
          </h2>

          <p className="mt-6 text-lg leading-8 text-[#9AA1AC]">
            Explore our complete range of sheet metal forming
            machinery engineered for precision, efficiency and
            reliability.
          </p>
        </div>

        <div className="mt-20 grid lg:grid-cols-[1.1fr_1fr] gap-8">
          <div className="group border border-white/10 bg-[#0D1219] overflow-hidden transition-all duration-500 hover:border-white/20">
            <div className="relative bg-[#0D1219] p-8">
              <div
                className="absolute inset-0 opacity-[0.06] mix-blend-overlay pointer-events-none"
                style={{
                  backgroundImage:
                    "linear-gradient(#C9CDD4 1px, transparent 1px), linear-gradient(90deg, #C9CDD4 1px, transparent 1px)",
                  backgroundSize: "48px 48px",
                }}
              />
              <img
                src={featured.image}
                alt={featured.title}
                className="relative h-[340px] w-full object-contain transition duration-500 group-hover:scale-105"
              />
            </div>

            <div className="border-t border-white/10 p-8">
              <span className="font-mono text-[11px] tracking-[0.18em] uppercase text-[#FF8A4C]">
                Featured Product
              </span>

              <h3 className="mt-3 text-3xl font-bold text-[#E8E2D5]">
                {featured.title}
              </h3>

              <p className="mt-4 text-[#9AA1AC] leading-7">
                {featured.description}
              </p>

              <Link
                to={`/products/${featured.slug}`}
                className="group/btn mt-6 inline-flex items-center gap-2 font-semibold text-[#E8E2D5] transition-colors hover:text-[#FF8A4C]"
              >
                Learn More
                <ArrowRight
                  size={18}
                  className="transition-transform group-hover/btn:translate-x-1"
                />
              </Link>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-6">
            {remainingProducts.map((product) => (
              <div
                key={product.id}
                className="group border border-white/10 bg-[#0D1219] overflow-hidden transition-all duration-300 hover:border-white/20 hover:-translate-y-1"
              >
                <div className="relative bg-[#0D1219] p-4 border-b border-white/10">
                  <span className="absolute top-4 left-4 font-mono text-xs font-bold text-[#FF6B1A]">
                    {product.id}
                  </span>

                  <img
                    src={product.image}
                    alt={product.title}
                    className="h-40 w-full object-contain transition duration-500 group-hover:scale-105"
                  />
                </div>

                <div className="p-5">
                  <h3 className="font-semibold text-[#E8E2D5] leading-6">
                    {product.title}
                  </h3>

                  <p className="mt-2 text-sm text-[#9AA1AC] leading-6">
                    {product.description}
                  </p>

                  <Link
                    to={`/products/${product.slug}`}
                    className="group/btn mt-4 inline-flex items-center gap-2 text-sm font-medium text-[#E8E2D5] transition-colors hover:text-[#FF8A4C]"
                  >
                    View Details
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

        <div className="mt-10 flex justify-center">
          <Link
            to="/products"
            className="group inline-flex items-center gap-2 border border-white/15 px-8 py-4 font-semibold text-[#E8E2D5] transition hover:border-[#FF6B1A]/40 hover:text-[#FF8A4C]"
          >
            View All Products
            <ArrowUpRight
              size={18}
              className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Products;