import React from 'react';
import { Link } from 'react-router';
import { ArrowUpRight, MessageCircle } from 'lucide-react';
import { ClipReveal, StaggerItem } from './MotionPrimitives';
import { Product } from '../data/productStore';

export const ProductCard: React.FC<{ product: Product }> = ({ product }) => {
  const isCopper = product.category.startsWith('Copper');

  return (
    <StaggerItem className={`ingot-card group ${isCopper ? 'ingot-copper' : 'ingot-steel'}`}>
      <div className="relative h-52 overflow-hidden">
        <ClipReveal className="h-full">
          <img
            src={product.images[0]}
            alt={product.name}
            loading="lazy"
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
          />
        </ClipReveal>
        <span className="ingot-sheen" aria-hidden="true" />
        <span className="ingot-mark" aria-hidden="true">
          {isCopper ? 'Cu' : product.category.split(' ')[0]}
        </span>
      </div>

      <div className="flex-1 px-6 pt-6 space-y-3">
        <span className="ingot-tag">{product.category}</span>
        <h3 className="font-display text-3xl font-extrabold uppercase text-white">{product.name}</h3>
        <p className="text-sm text-[#B7B7B7] leading-relaxed line-clamp-3">
          {product.shortDescription}
        </p>
      </div>

      <div className="p-6 flex flex-wrap items-center justify-between gap-4">
        <Link
          to={`/contact?product=${encodeURIComponent(product.name)}`}
          className="ui-button ui-button-primary inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.12em] px-5 py-3"
        >
          <MessageCircle className="w-3.5 h-3.5" />
          <span>Enquire Now</span>
        </Link>
        <Link to={`/products/${product.slug}`} className="ui-link text-white">
          <span>View Details</span>
          <i>
            <ArrowUpRight className="w-4 h-4" />
          </i>
        </Link>
      </div>
    </StaggerItem>
  );
};
