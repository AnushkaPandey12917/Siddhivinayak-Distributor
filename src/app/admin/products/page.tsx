"use client";

import { useEffect, useState } from "react";
import { AdminNav } from "@/components/admin/admin-nav";
import { getProducts, getCategories, createProduct, updateProduct, deleteProduct } from "@/lib/api-client";
import { Package, Plus, Trash2, Edit3, Image, Upload, CheckCircle2, Search, X } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function AdminProductsPage() {
  const [products, setProducts] = useState<any[]>([]);
  const [categories, setCategories] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    name: "",
    category: "Housekeeping Chemicals",
    brand: "Siddhivinayak",
    description: "",
    mrp: 0,
    distributorPrice: "Bulk Only",
    availability: "In Stock",
    featured: false,
    popular: false,
    icon: "✨",
  });

  const [selectedFiles, setSelectedFiles] = useState<FileList | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [msg, setMsg] = useState("");

  const fetchData = async () => {
    setLoading(true);
    try {
      const [prodRes, catRes] = await Promise.all([getProducts({ limit: "100" }), getCategories()]);
      if (prodRes.success) setProducts(prodRes.products);
      if (catRes.success) setCategories(catRes.categories);
    } catch (err) {
      console.error("Fetch products error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleOpenCreate = () => {
    setEditingId(null);
    setFormData({
      name: "",
      category: categories[0]?.name || "Housekeeping Chemicals",
      brand: "Siddhivinayak",
      description: "",
      mrp: 0,
      distributorPrice: "Bulk Only",
      availability: "In Stock",
      featured: false,
      popular: false,
      icon: "✨",
    });
    setSelectedFiles(null);
    setIsModalOpen(true);
  };

  const handleOpenEdit = (prod: any) => {
    setEditingId(prod._id);
    setFormData({
      name: prod.name,
      category: prod.category,
      brand: prod.brand || "Siddhivinayak",
      description: prod.description || "",
      mrp: prod.mrp || 0,
      distributorPrice: prod.distributorPrice || "Bulk Only",
      availability: prod.availability || "In Stock",
      featured: prod.featured || false,
      popular: prod.popular || false,
      icon: prod.icon || "✨",
    });
    setSelectedFiles(null);
    setIsModalOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setMsg("");

    try {
      const body = new FormData();
      Object.entries(formData).forEach(([key, value]) => {
        body.append(key, String(value));
      });

      if (selectedFiles) {
        Array.from(selectedFiles).forEach((file) => {
          body.append("images", file);
        });
      }

      let res;
      if (editingId) {
        res = await updateProduct(editingId, body);
      } else {
        res = await createProduct(body);
      }

      if (res.success) {
        setMsg(editingId ? "Product updated!" : "Product created!");
        setIsModalOpen(false);
        fetchData();
      }
    } catch (err: any) {
      setMsg(err.message || "Operation failed.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (confirm("Are you sure you want to delete this product?")) {
      await deleteProduct(id);
      fetchData();
    }
  };

  return (
    <div className="flex min-h-screen bg-slate-950 text-slate-100">
      <AdminNav />
      <main className="flex-1 p-8 overflow-y-auto">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-2xl font-bold text-white tracking-tight">Product Catalogue Management</h1>
            <p className="text-xs text-slate-400">Add, edit, upload images, and manage inventory</p>
          </div>
          <Button onClick={handleOpenCreate} className="bg-primary hover:bg-primary/90 text-white rounded-xl gap-2 text-xs">
            <Plus size={16} /> Add New Product
          </Button>
        </div>

        {/* Product Table */}
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-300">
              <thead className="bg-slate-800/50 text-slate-400 uppercase text-[10px] tracking-wider">
                <tr>
                  <th className="p-3 rounded-l-xl">Image</th>
                  <th className="p-3">Product Name</th>
                  <th className="p-3">Category</th>
                  <th className="p-3">Price / Availability</th>
                  <th className="p-3">Featured</th>
                  <th className="p-3 rounded-r-xl text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60">
                {products.map((prod) => (
                  <tr key={prod._id} className="hover:bg-slate-800/30 transition-colors">
                    <td className="p-3">
                      <div className="w-10 h-10 rounded-xl bg-slate-800 flex items-center justify-center text-xl overflow-hidden">
                        {prod.images && prod.images.length > 0 ? (
                          <img
                            src={prod.images[0].url.startsWith('/') ? `http://localhost:5000${prod.images[0].url}` : prod.images[0].url}
                            alt=""
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          prod.icon || "✨"
                        )}
                      </div>
                    </td>
                    <td className="p-3">
                      <div className="font-bold text-white">{prod.name}</div>
                      <div className="text-[10px] text-slate-400 line-clamp-1">{prod.description || "No description"}</div>
                    </td>
                    <td className="p-3 text-slate-300">{prod.category}</td>
                    <td className="p-3">
                      <span className="px-2 py-0.5 rounded-full bg-slate-800 text-slate-300 text-[10px] font-semibold">
                        {prod.distributorPrice || prod.availability}
                      </span>
                    </td>
                    <td className="p-3">
                      {prod.featured ? (
                        <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 text-[10px] font-bold">Yes</span>
                      ) : (
                        <span className="text-slate-500 text-[10px]">No</span>
                      )}
                    </td>
                    <td className="p-3 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button onClick={() => handleOpenEdit(prod)} className="p-2 rounded-lg bg-slate-800 text-slate-300 hover:text-white hover:bg-slate-700">
                          <Edit3 size={14} />
                        </button>
                        <button onClick={() => handleDelete(prod._id)} className="p-2 rounded-lg bg-slate-800 text-red-400 hover:bg-red-500/20">
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Modal */}
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
            <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 max-w-lg w-full text-left relative">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-lg font-bold text-white">{editingId ? "Edit Product" : "Create Product"}</h3>
                <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-white"><X size={18} /></button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1">Product Name *</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full h-10 px-3 rounded-xl bg-slate-800 border border-slate-700 text-white text-xs"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-400 mb-1">Category</label>
                    <select
                      value={formData.category}
                      onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                      className="w-full h-10 px-3 rounded-xl bg-slate-800 border border-slate-700 text-white text-xs"
                    >
                      {categories.map((c) => (
                        <option key={c._id || c.name} value={c.name}>{c.name}</option>
                      ))}
                      <option value="Housekeeping Chemicals">Housekeeping Chemicals</option>
                      <option value="Cleaning Equipment">Cleaning Equipment</option>
                      <option value="Paper Products">Paper Products</option>
                      <option value="Hand Wash">Hand Wash</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-400 mb-1">Price Tag / Availability</label>
                    <input
                      type="text"
                      value={formData.distributorPrice}
                      onChange={(e) => setFormData({ ...formData, distributorPrice: e.target.value })}
                      placeholder="e.g. Bulk Only / Ask for Quote"
                      className="w-full h-10 px-3 rounded-xl bg-slate-800 border border-slate-700 text-white text-xs"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1">Description</label>
                  <textarea
                    rows={3}
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    className="w-full p-3 rounded-xl bg-slate-800 border border-slate-700 text-white text-xs"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1">Upload Product Images</label>
                  <input
                    type="file"
                    multiple
                    accept="image/*"
                    onChange={(e) => setSelectedFiles(e.target.files)}
                    className="w-full text-xs text-slate-400 border border-slate-700 rounded-xl p-2 bg-slate-800"
                  />
                </div>

                <div className="flex items-center gap-6 pt-2">
                  <label className="flex items-center gap-2 text-xs text-slate-300">
                    <input
                      type="checkbox"
                      checked={formData.featured}
                      onChange={(e) => setFormData({ ...formData, featured: e.target.checked })}
                    />
                    Featured on Homepage
                  </label>
                </div>

                <Button type="submit" disabled={submitting} className="w-full bg-primary hover:bg-primary/90 text-white rounded-xl h-11 text-xs font-semibold mt-4">
                  {submitting ? "Saving Product..." : "Save Product"}
                </Button>
              </form>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
