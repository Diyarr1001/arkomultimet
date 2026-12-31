import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router';
import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';
import { PageWrapper, Reveal } from '../components/MotionPrimitives';
import { CtaBanner } from '../components/CtaBanner';
import { Product, getProductBySlug } from '../data/productStore';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export const ProductDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const [product, setProduct] = useState<Product | undefined>(() =>
    slug ? getProductBySlug(slug) : undefined
  );
  const [activeImage, setActiveImage] = useState(0);

  useEffect(() => {
    const sync = () => {
      if (slug) setProduct(getProductBySlug(slug));
    };
    sync();
    window.addEventListener('arko-products-updated', sync);
    return () => window.removeEventListener('arko-products-updated', sync);
  }, [slug]);

  useDocumentTitle(
    product
      ? `${product.name} | ARKO Multimet Private Limited`
      : 'Product Not Found | ARKO Multimet Private Limited'
  );

  if (!product) {
    return (
      <PageWrapper>
        <section className="w-full pt-36 pb-24 border-b border-white/10">
          <div className="edge-container max-w-2xl space-y-6">
            <h1 className="font-display text-4xl font-bold uppercase text-white">
              Product Not Found
            </h1>
            <p className="text-[#B7B7B7]">
              This product is either unpublished or unavailable. Please return to the Products
              catalogue.
            </p>
            <Link
              to="/products"
              className="inline-flex items-center gap-2 bg-[#F36B16] hover:bg-[#FF8A24] text-white text-xs font-semibold uppercase tracking-[0.14em] px-6 py-3.5"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Products</span>
            </Link>
          </div>
        </section>
      </PageWrapper>
    );
  }

  return (
    <PageWrapper>
      <section className="w-full pt-32 pb-20 border-b border-white/10">
        <div className="edge-container space-y-10">
          <Link
            to="/products"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#B7B7B7] hover:text-[#F36B16] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>All Products</span>
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
            {/* Image Gallery */}
            <div className="lg:col-span-6 space-y-4">
              <div className="border border-white/10 bg-[#141619] overflow-hidden aspect-[4/3]">
                <img
                  src={product.images[activeImage] || product.images[0]}
                  alt={`${product.name} — illustrative industrial image`}
                  className="w-full h-full object-cover"
                />
              </div>
              {product.verificationNote && (
                <p className="text-xs text-[#8E939B]">
                  Note: {product.verificationNote}
                </p>
              )}
              {product.images.length > 1 && (
                <div className="flex flex-wrap gap-3">
                  {product.images.map((img, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setActiveImage(idx)}
                      className={`w-20 h-16 border overflow-hidden ${
                        activeImage === idx ? 'border-[#F36B16]' : 'border-white/15 opacity-70'
                      }`}
                    >
                      <img src={img} alt="" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Product Details */}
            <div className="lg:col-span-6 space-y-8">
              <Reveal className="space-y-3">
                <span className="text-xs font-mono-tech uppercase tracking-[0.18em] text-[#F36B16]">
                  {product.category}
                </span>
                <h1 className="font-display text-4xl sm:text-5xl font-bold uppercase text-white">
                  {product.name}
                </h1>
                <p className="text-base text-[#B7B7B7] leading-relaxed">{product.description}</p>
              </Reveal>

              {product.specifications.length > 0 && (
                <div className="space-y-3">
                  <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-white border-b border-white/10 pb-2">
                    Specifications
                  </h2>
                  <div className="bg-[rgba(18,16,19,0.76)] backdrop-blur-sm border border-white/10 divide-y divide-white/10 text-sm">
                    {product.specifications.map((spec, idx) => (
                      <div key={idx} className="grid grid-cols-12 px-4 py-3 gap-2">
                        <span className="col-span-5 text-[#7A7D82]">{spec.label}</span>
                        <span className="col-span-7 text-white font-mono-tech text-xs sm:text-sm">
                          {spec.value}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {product.applications.length > 0 && (
                <div className="space-y-3">
                  <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-white border-b border-white/10 pb-2">
                    Potential Industrial Applications
                  </h2>
                  <ul className="space-y-2">
                    {product.applications.map((app) => (
                      <li key={app} className="flex items-start gap-2.5 text-sm text-[#B7B7B7]">
                        <CheckCircle2 className="w-4 h-4 text-[#F36B16] shrink-0 mt-0.5" />
                        <span>{app}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="pt-2 flex flex-wrap gap-4">
                <Link
                  to={`/contact?product=${encodeURIComponent(product.name)}`}
                  className="ui-button ui-button-primary inline-flex items-center gap-2.5 text-xs sm:text-sm font-bold uppercase tracking-[0.14em] px-8 py-4"
                >
                  <span>Enquire Now</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CtaBanner />
    </PageWrapper>
  );
};
