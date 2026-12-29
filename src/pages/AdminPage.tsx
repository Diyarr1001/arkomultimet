import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Plus,
  Pencil,
  Trash2,
  Eye,
  EyeOff,
  Star,
  Save,
  X,
  Upload,
  RotateCcw,
  ExternalLink,
} from 'lucide-react';
import { PageWrapper, Reveal } from '../components/MotionPrimitives';
import {
  Product,
  ProductSpec,
  getAllProducts,
  saveAllProducts,
  resetProductsToDefault,
  slugify,
} from '../data/productStore';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

const emptyForm = (): Omit<Product, 'id' | 'slug' | 'updatedAt'> => ({
  name: '',
  category: 'CRC Grades',
  shortDescription: '',
  description: '',
  images: ['/images/casting-aluminium.jpg'],
  specifications: [{ label: '', value: '' }],
  applications: [''],
  displayOrder: 5,
  featured: false,
  published: false,
});

export const AdminPage: React.FC = () => {
  useDocumentTitle('Product Admin | ARKO Multimet Private Limited');
  const [products, setProducts] = useState<Product[]>(() => getAllProducts());
  const [editingId, setEditingId] = useState<string | null>(null);
  const [isCreating, setIsCreating] = useState(false);
  const [form, setForm] = useState(emptyForm());
  const [newImageUrl, setNewImageUrl] = useState('');

  useEffect(() => {
    const sync = () => setProducts(getAllProducts());
    window.addEventListener('arko-products-updated', sync);
    return () => window.removeEventListener('arko-products-updated', sync);
  }, []);

  const persist = (next: Product[]) => {
    const sorted = [...next].sort((a, b) => a.displayOrder - b.displayOrder);
    setProducts(sorted);
    saveAllProducts(sorted);
  };

  const startCreate = () => {
    setIsCreating(true);
    setEditingId(null);
    setForm({
      ...emptyForm(),
      displayOrder: products.length + 1,
    });
  };

  const startEdit = (product: Product) => {
    setIsCreating(false);
    setEditingId(product.id);
    setForm({
      name: product.name,
      category: product.category,
      shortDescription: product.shortDescription,
      description: product.description,
      images: product.images.length ? [...product.images] : ['/images/casting-aluminium.jpg'],
      specifications: product.specifications.length
        ? product.specifications.map((s) => ({ ...s }))
        : [{ label: '', value: '' }],
      applications: product.applications.length ? [...product.applications] : [''],
      displayOrder: product.displayOrder,
      featured: product.featured,
      published: product.published,
    });
  };

  const cancelForm = () => {
    setIsCreating(false);
    setEditingId(null);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;
    Array.from(files).forEach((file) => {
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === 'string') {
          setForm((prev) => ({
            ...prev,
            images: [...prev.images, reader.result as string],
          }));
        }
      };
      reader.readAsDataURL(file);
    });
  };

  const handleSave = (asDraft?: boolean) => {
    if (!form.name.trim()) return;
    const cleanSpecs: ProductSpec[] = form.specifications.filter(
      (s) => s.label.trim() || s.value.trim()
    );
    const cleanApps = form.applications.filter((a) => a.trim());
    const slug = slugify(form.name);
    const published = asDraft !== undefined ? !asDraft : form.published;

    if (isCreating) {
      const newProduct: Product = {
        id: `${slug}-${Date.now()}`,
        slug,
        name: form.name.trim(),
        category: form.category.trim() || 'General',
        shortDescription: form.shortDescription.trim(),
        description: form.description.trim() || form.shortDescription.trim(),
        images: form.images.length ? form.images : ['/images/casting-aluminium.jpg'],
        specifications: cleanSpecs,
        applications: cleanApps,
        displayOrder: Number(form.displayOrder) || products.length + 1,
        featured: form.featured,
        published,
        updatedAt: new Date().toISOString(),
      };
      persist([...products, newProduct]);
    } else if (editingId) {
      persist(
        products.map((p) =>
          p.id === editingId
            ? {
                ...p,
                slug,
                name: form.name.trim(),
                category: form.category.trim() || 'General',
                shortDescription: form.shortDescription.trim(),
                description: form.description.trim() || form.shortDescription.trim(),
                images: form.images.length ? form.images : ['/images/casting-aluminium.jpg'],
                specifications: cleanSpecs,
                applications: cleanApps,
                displayOrder: Number(form.displayOrder) || p.displayOrder,
                featured: form.featured,
                published,
                updatedAt: new Date().toISOString(),
              }
            : p
        )
      );
    }

    setIsCreating(false);
    setEditingId(null);
  };

  const togglePublish = (id: string) => {
    persist(
      products.map((p) =>
        p.id === id ? { ...p, published: !p.published, updatedAt: new Date().toISOString() } : p
      )
    );
  };

  const toggleFeatured = (id: string) => {
    persist(
      products.map((p) =>
        p.id === id ? { ...p, featured: !p.featured, updatedAt: new Date().toISOString() } : p
      )
    );
  };

  const deleteProduct = (id: string) => {
    persist(products.filter((p) => p.id !== id));
  };

  return (
    <PageWrapper>
      <section className="w-full pt-32 pb-20 border-b border-white/10">
        <div className="edge-container space-y-10">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/10 pb-8">
            <div className="space-y-2">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#F36B16]">
                Admin Panel
              </span>
              <h1 className="font-display text-4xl sm:text-5xl font-bold uppercase text-white">
                PRODUCT <span className="text-[#F36B16]">MANAGEMENT</span>
              </h1>
              <p className="text-sm text-[#B7B7B7] max-w-2xl">
                Add, edit, delete, reorder, feature, and publish or unpublish products. Only
                published products appear on the public Products page, and featured published
                products populate the Homepage.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={startCreate}
                className="inline-flex items-center gap-2 bg-[#F36B16] hover:bg-[#FF8A24] text-white text-xs font-semibold uppercase tracking-[0.14em] px-5 py-3 transition-colors"
              >
                <Plus className="w-4 h-4" />
                <span>Add Product</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  resetProductsToDefault();
                  setProducts(getAllProducts());
                }}
                className="inline-flex items-center gap-2 border border-white/20 hover:border-[#F36B16] text-[#B7B7B7] hover:text-white text-xs font-semibold uppercase tracking-[0.14em] px-4 py-3 transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset Defaults</span>
              </button>
            </div>
          </Reveal>

          {/* Create / Edit Form */}
          {(isCreating || editingId) && (
            <div className="bg-[rgba(18,16,19,0.9)] backdrop-blur-md border border-[#F36B16]/50 p-6 sm:p-8 space-y-6">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <h2 className="font-display text-2xl font-bold uppercase text-white">
                  {isCreating ? 'Add New Product' : `Edit Product: ${form.name}`}
                </h2>
                <button
                  type="button"
                  onClick={cancelForm}
                  className="text-[#B7B7B7] hover:text-white p-1"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                <div className="space-y-1.5">
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#B7B7B7]">
                    Product Name *
                  </label>
                  <input
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="e.g. Fish Cutting"
                    className="w-full bg-[#0B090C] border border-white/15 focus:border-[#F36B16] focus:outline-none px-4 py-2.5 text-sm text-white"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#B7B7B7]">
                    Category
                  </label>
                  <input
                    type="text"
                    value={form.category}
                    onChange={(e) => setForm({ ...form, category: e.target.value })}
                    placeholder="e.g. CRC Grades, Copper Grades"
                    className="w-full bg-[#0B090C] border border-white/15 focus:border-[#F36B16] focus:outline-none px-4 py-2.5 text-sm text-white"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#B7B7B7]">
                    Display Order
                  </label>
                  <input
                    type="number"
                    min={1}
                    value={form.displayOrder}
                    onChange={(e) =>
                      setForm({ ...form, displayOrder: parseInt(e.target.value, 10) || 1 })
                    }
                    className="w-full bg-[#0B090C] border border-white/15 focus:border-[#F36B16] focus:outline-none px-4 py-2.5 text-sm text-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="space-y-1.5">
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#B7B7B7]">
                    Short Description
                  </label>
                  <textarea
                    rows={2}
                    value={form.shortDescription}
                    onChange={(e) => setForm({ ...form, shortDescription: e.target.value })}
                    className="w-full bg-[#0B090C] border border-white/15 focus:border-[#F36B16] focus:outline-none px-4 py-2.5 text-sm text-white"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#B7B7B7]">
                    Full Description
                  </label>
                  <textarea
                    rows={2}
                    value={form.description}
                    onChange={(e) => setForm({ ...form, description: e.target.value })}
                    className="w-full bg-[#0B090C] border border-white/15 focus:border-[#F36B16] focus:outline-none px-4 py-2.5 text-sm text-white"
                  />
                </div>
              </div>

              {/* Multiple Images Upload */}
              <div className="space-y-3">
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#B7B7B7]">
                  Product Images ({form.images.length})
                </label>
                <div className="flex flex-wrap gap-3">
                  {form.images.map((img, idx) => (
                    <div key={idx} className="relative w-24 h-20 border border-white/15 bg-[#0B090C]">
                      <img src={img} alt="" className="w-full h-full object-cover" />
                      <button
                        type="button"
                        onClick={() =>
                          setForm((prev) => ({
                            ...prev,
                            images: prev.images.filter((_, i) => i !== idx),
                          }))
                        }
                        className="absolute -top-2 -right-2 bg-[#F36B16] text-white rounded-full p-0.5"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </div>
                  ))}
                  <label className="w-24 h-20 border border-dashed border-white/25 hover:border-[#F36B16] flex flex-col items-center justify-center gap-1 cursor-pointer text-xs text-[#B7B7B7]">
                    <Upload className="w-4 h-4 text-[#F36B16]" />
                    <span>Upload</span>
                    <input
                      type="file"
                      accept="image/*"
                      multiple
                      onChange={handleFileUpload}
                      className="hidden"
                    />
                  </label>
                </div>
                <div className="flex gap-2 max-w-md">
                  <input
                    type="text"
                    value={newImageUrl}
                    onChange={(e) => setNewImageUrl(e.target.value)}
                    placeholder="Or paste image URL..."
                    className="flex-1 bg-[#0B090C] border border-white/15 px-3 py-2 text-xs text-white"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      if (!newImageUrl.trim()) return;
                      setForm((prev) => ({
                        ...prev,
                        images: [...prev.images, newImageUrl.trim()],
                      }));
                      setNewImageUrl('');
                    }}
                    className="bg-white/10 hover:bg-white/20 text-white text-xs px-3 py-2"
                  >
                    Add URL
                  </button>
                </div>
              </div>

              {/* Technical Specifications */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold uppercase tracking-wider text-[#B7B7B7]">
                    Technical Specifications
                  </label>
                  <button
                    type="button"
                    onClick={() =>
                      setForm((prev) => ({
                        ...prev,
                        specifications: [...prev.specifications, { label: '', value: '' }],
                      }))
                    }
                    className="text-xs text-[#F36B16] hover:text-white"
                  >
                    + Add Specification
                  </button>
                </div>
                <div className="space-y-2">
                  {form.specifications.map((spec, idx) => (
                    <div key={idx} className="grid grid-cols-1 sm:grid-cols-12 gap-2">
                      <input
                        type="text"
                        placeholder="Specification Label"
                        value={spec.label}
                        onChange={(e) => {
                          const next = [...form.specifications];
                          next[idx].label = e.target.value;
                          setForm({ ...form, specifications: next });
                        }}
                        className="sm:col-span-5 bg-[#0B090C] border border-white/15 px-3 py-2 text-xs text-white"
                      />
                      <input
                        type="text"
                        placeholder="Value"
                        value={spec.value}
                        onChange={(e) => {
                          const next = [...form.specifications];
                          next[idx].value = e.target.value;
                          setForm({ ...form, specifications: next });
                        }}
                        className="sm:col-span-6 bg-[#0B090C] border border-white/15 px-3 py-2 text-xs text-white"
                      />
                      <button
                        type="button"
                        onClick={() =>
                          setForm((prev) => ({
                            ...prev,
                            specifications: prev.specifications.filter((_, i) => i !== idx),
                          }))
                        }
                        className="sm:col-span-1 text-[#7A7D82] hover:text-[#F36B16] flex items-center justify-center"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Toggles & Save Actions */}
              <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-white/10">
                <div className="flex items-center gap-6 text-sm text-[#B7B7B7]">
                  <label className="inline-flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={form.featured}
                      onChange={(e) => setForm({ ...form, featured: e.target.checked })}
                      className="accent-[#F36B16]"
                    />
                    <span>Featured on Homepage</span>
                  </label>
                  <label className="inline-flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={form.published}
                      onChange={(e) => setForm({ ...form, published: e.target.checked })}
                      className="accent-[#F36B16]"
                    />
                    <span>Published</span>
                  </label>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => handleSave(true)}
                    className="border border-white/20 hover:border-white text-white text-xs font-semibold uppercase tracking-wider px-5 py-2.5"
                  >
                    Save as Draft
                  </button>
                  <button
                    type="button"
                    onClick={() => handleSave(false)}
                    className="inline-flex items-center gap-2 bg-[#F36B16] hover:bg-[#FF8A24] text-white text-xs font-semibold uppercase tracking-wider px-6 py-2.5"
                  >
                    <Save className="w-4 h-4" />
                    <span>Save &amp; Publish</span>
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Product List Table */}
          <div className="bg-[rgba(18,16,19,0.82)] backdrop-blur-sm border border-white/10 overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-white/10 text-xs uppercase tracking-wider text-[#7A7D82]">
                <tr>
                  <th className="px-5 py-4">Order</th>
                  <th className="px-5 py-4">Product</th>
                  <th className="px-5 py-4">Category</th>
                  <th className="px-5 py-4">Status</th>
                  <th className="px-5 py-4">Featured</th>
                  <th className="px-5 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {products.map((p) => (
                  <tr key={p.id} className="hover:bg-white/[0.02]">
                    <td className="px-5 py-4 font-mono-tech text-[#F36B16]">#{p.displayOrder}</td>
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={p.images[0]}
                          alt={p.name}
                          className="w-12 h-10 object-cover border border-white/10"
                        />
                        <div>
                          <p className="font-semibold text-white">{p.name}</p>
                          <p className="text-xs text-[#7A7D82] line-clamp-1 max-w-xs">
                            {p.shortDescription}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-4 text-[#B7B7B7]">{p.category}</td>
                    <td className="px-5 py-4">
                      <button
                        type="button"
                        onClick={() => togglePublish(p.id)}
                        className={`inline-flex items-center gap-1.5 text-xs px-2.5 py-1 border ${
                          p.published
                            ? 'border-emerald-500/40 text-emerald-400 bg-emerald-500/10'
                            : 'border-white/20 text-[#B7B7B7] bg-white/5'
                        }`}
                      >
                        {p.published ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                        <span>{p.published ? 'Published' : 'Draft'}</span>
                      </button>
                    </td>
                    <td className="px-5 py-4">
                      <button
                        type="button"
                        onClick={() => toggleFeatured(p.id)}
                        className={`inline-flex items-center gap-1.5 text-xs px-2.5 py-1 border ${
                          p.featured
                            ? 'border-[#F36B16]/50 text-[#F36B16] bg-[#F36B16]/10'
                            : 'border-white/15 text-[#7A7D82]'
                        }`}
                      >
                        <Star className="w-3.5 h-3.5" />
                        <span>{p.featured ? 'Featured' : 'Standard'}</span>
                      </button>
                    </td>
                    <td className="px-5 py-4 text-right">
                      <div className="inline-flex items-center gap-2">
                        {p.published && (
                          <Link
                            to={`/products/${p.slug}`}
                            className="p-2 text-[#B7B7B7] hover:text-white border border-white/10"
                            title="View Public Page"
                          >
                            <ExternalLink className="w-4 h-4" />
                          </Link>
                        )}
                        <button
                          type="button"
                          onClick={() => startEdit(p)}
                          className="p-2 text-[#B7B7B7] hover:text-[#F36B16] border border-white/10"
                          title="Edit"
                        >
                          <Pencil className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => deleteProduct(p.id)}
                          className="p-2 text-[#B7B7B7] hover:text-red-400 border border-white/10"
                          title="Delete"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </PageWrapper>
  );
};
