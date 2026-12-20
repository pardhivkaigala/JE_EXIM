import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { products, productCategories, type Category } from "../data/products";
import SectionHeading from "./SectionHeading";

export default function Products() {
  const [active, setActive] = useState<Category>("All");
  const reduceMotion = useReducedMotion();
  const visible = active === "All" ? products : products.filter((product) => product.category === active);

  return (
    <section id="products" aria-labelledby="products-title" className="bg-sand py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="Our Export Range"
          title={<span id="products-title">What We <span className="font-light italic text-gold">Export.</span></span>}
          sub="Fresh fruits, vegetables, rice, coconut, spices and pulses from India, selected for your requirements and dispatched exclusively by air cargo."
        />

        <div className="mt-12 flex flex-col gap-4 border-b border-forest/20 sm:flex-row sm:items-end sm:justify-between">
          <div role="group" aria-label="Filter products by category" className="flex flex-wrap gap-x-5 gap-y-1 sm:gap-x-7">
            {productCategories.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setActive(category)}
                aria-pressed={active === category}
                aria-controls="product-gallery"
                className={`relative border-b-2 px-0.5 pb-4 pt-2 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forest ${
                  active === category ? "border-forest text-forest" : "border-transparent text-forest/60 hover:border-gold hover:text-forest"
                }`}
              >
                {category === "All" ? "All Products" : category}
              </button>
            ))}
          </div>
          <p role="status" className="shrink-0 pb-4 text-xs tracking-wide text-forest/60">
            {visible.length} products
          </p>
        </div>

        <motion.div id="product-gallery" layout={!reduceMotion} className="mt-10 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout" initial={false}>
            {visible.map((product) => (
              <motion.article
                key={product.name}
                layout={!reduceMotion}
                initial={{ opacity: 0, y: reduceMotion ? 0 : 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: reduceMotion ? 0 : 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="group flex min-w-0 flex-col"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-cream">
                  <img
                    src={product.img}
                    alt={product.alt ?? product.name}
                    width={800}
                    height={600}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    onError={(event) => {
                      const image = event.currentTarget;
                      if (product.fallback && !image.dataset.fallbackUsed) {
                        image.dataset.fallbackUsed = "true";
                        image.src = product.fallback;
                      }
                    }}
                    className={`h-full w-full object-cover transition-transform duration-700 ease-out motion-safe:group-hover:scale-105 ${product.pos ?? "object-center"}`}
                  />
                </div>

                <div className="flex flex-1 flex-col pt-5">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-forest/60">
                    <span>{product.category}</span>
                    {product.tag && <span>{product.tag}</span>}
                  </div>
                  <h3 className="mt-2 font-display text-[28px] font-medium leading-tight text-forest">{product.name}</h3>
                  <p className="mt-2 text-xs font-medium tracking-wide text-moss">{product.aka}</p>
                  <p className="mt-3 text-sm leading-relaxed text-ink/70">{product.desc}</p>
                  <a
                    href="#contact"
                    aria-label={`Enquire about ${product.name}`}
                    onClick={() => window.dispatchEvent(new CustomEvent("product-enquiry", { detail: product.name }))}
                    className="mt-auto inline-flex w-fit items-center gap-2 border-b border-forest/25 pb-1 pt-5 text-sm font-semibold text-forest transition-colors hover:border-gold hover:text-moss focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forest"
                  >
                    Enquire Now
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-300 motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5" aria-hidden="true" />
                  </a>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        <p className="mt-14 border-t border-forest/15 pt-7 text-center text-sm leading-relaxed text-ink/65">
          Looking for a different fruit, spice, pulse or a mixed air cargo consignment?{" "}
          <a href="#contact" className="font-semibold text-forest underline decoration-gold underline-offset-4">Ask our export desk.</a>
        </p>
      </div>
    </section>
  );
}
