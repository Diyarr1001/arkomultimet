import React, { useEffect, useState } from 'react';
import { PageHero } from '../components/PageHero';
import { PageWrapper, Reveal, StaggerGroup } from '../components/MotionPrimitives';
import { CtaBanner } from '../components/CtaBanner';
import { ProductCard } from '../components/ProductCard';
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
              <ProductCard key={product.id} product={product} />
            ))}
          </StaggerGroup>
        </div>
      </section>

      <CtaBanner />
    </PageWrapper>
  );
};
