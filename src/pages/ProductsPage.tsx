import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, MessageCircle } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { PageWrapper, Reveal, StaggerGroup, StaggerItem } from '../components/MotionPrimitives';
import { CtaBanner } from '../components/CtaBanner';
import { Product, getPublishedProducts } from '../data/productStore';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export const ProductsPage: React.FC = () => {
  useDocumentTitle(
    'Products | ARKO Multimet Private Limited',
    'Explore ARKO Multimet Private Limited’s non-ferrous metal and industrial product catalogue.'
  );
  const [products, setProducts] = useState<Product[]>(() => getPublishedProducts());

  useEffect(() => {
    const sync = () => setProducts(getPublishedProducts());
    window.addEventListener('arko-products-updated', sync);
    return () => window.removeEventListener('arko-products-updated', sync);
  }, []);

  return (
    <PageWrapper>
      <PageHero
        eyebrow="Product Catalogue"
        title="OUR PRODUCTS"
        accentWord="PRODUCTS"
        subtitle="Non-ferrous metal and industrial charge grades supplied for precision casting and metallurgical applications."
        image="/images/casting-copper.jpg"
        imageAlt="ARKO Multimet industrial product catalogue"
      />

      <section className="w-full bg-transparent border-b border-white/10">
        <div className="edge-container py-16 lg:py-24 space-y-12">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-2">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#F36B16]">
                Published Catalogue
              </span>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold uppercase text-white">
                AVAILABLE <span className="text-[#F36B16]">GRADES</span>
              </h2>
            </div>
            <p className="text-sm text-[#B7B7B7] max-w-md">
              Select any product to view configurable specifications or submit a direct technical
              enquiry.
            </p>
          </Reveal>

          <StaggerGroup className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.map((product) => (
              <StaggerItem
                key={product.id}
                className="border border-white/10 bg-[rgba(18,16,19,0.78)] backdrop-blur-sm flex flex-col justify-between overflow-hidden group hover:border-[#F36B16]/60 transition-colors"
              >
                <div>
                  <div className="relative h-52 overflow-hidden bg-[#0B090C]">
                    <img
                      src={product.images[0]}
                      alt={product.name}
                      loading="lazy"
                      className="w-full h-full object-cover opacity-85 group-hover:scale-105 transition-transform duration-700"
                    />
                    <span className="absolute top-3 left-3 text-[10px] font-mono-tech uppercase tracking-wider bg-[#0B090C]/85 border border-white/15 px-2.5 py-1 text-[#F36B16]">
                      {product.category}
                    </span>
                  </div>

                  <div className="p-6 space-y-3">
                    <h3 className="font-display text-2xl font-bold uppercase text-white group-hover:text-[#F36B16] transition-colors">
                      {product.name}
                    </h3>
                    <p className="text-sm text-[#B7B7B7] leading-relaxed line-clamp-3">
                      {product.shortDescription}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-2 flex items-center gap-3">
                  <Link
                    to={`/products/${product.slug}`}
                    className="group/btn flex-1 inline-flex items-center justify-center gap-1.5 rounded-sm border border-white/25 hover:border-[#FF7626] bg-[#202327]/70 text-white text-xs font-semibold uppercase tracking-[0.12em] px-3 py-2.5 transition-all"
                  >
                    <span>View Details</span>
                    <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                  </Link>
                  <Link
                    to={`/contact?product=${encodeURIComponent(product.name)}`}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-sm bg-[#FF7626] hover:bg-[#FF8E47] text-white text-xs font-semibold uppercase tracking-[0.12em] px-3 py-2.5 transition-all"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    <span>Enquire Now</span>
                  </Link>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      <CtaBanner />
    </PageWrapper>
  );
};
