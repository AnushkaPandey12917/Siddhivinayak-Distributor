"use client";

import { useEffect, useState } from "react";
import { AdminNav } from "@/components/admin/admin-nav";
import { getTestimonials, createTestimonial, deleteTestimonial } from "@/lib/api-client";
import { MessageSquare, Plus, Trash2, Star, X } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function AdminTestimonialsPage() {
  const [testimonials, setTestimonials] = useState<any[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [content, setContent] = useState("");
  const [rating, setRating] = useState(5);

  const fetchReviews = async () => {
    try {
      const res = await getTestimonials();
      if (res.success) setTestimonials(res.testimonials);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchReviews();
  }, []);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await createTestimonial({ name, company, content, rating, avatar: name.charAt(0) });
      if (res.success) {
        setIsModalOpen(false);
        setName("");
        setCompany("");
        setContent("");
        fetchReviews();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (id: string) => {
    if (confirm("Delete testimonial review?")) {
      await deleteTestimonial(id);
      fetchReviews();
    }
  };

  return (
    <div className="flex min-h-screen bg-slate-950 text-slate-100">
      <AdminNav />
      <main className="flex-1 p-8 overflow-y-auto">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-2xl font-bold text-white tracking-tight">Testimonial Reviews Manager</h1>
            <p className="text-xs text-slate-400">Manage client reviews displayed on homepage</p>
          </div>
          <Button onClick={() => setIsModalOpen(true)} className="bg-primary hover:bg-primary/90 text-white rounded-xl gap-2 text-xs">
            <Plus size={16} /> Add Testimonial
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {testimonials.map((t) => (
            <div key={t._id} className="bg-slate-900 border border-slate-800 rounded-3xl p-6 relative">
              <button onClick={() => handleDelete(t._id)} className="absolute top-6 right-6 p-2 rounded-lg bg-slate-800 text-red-400 hover:bg-red-500/20">
                <Trash2 size={14} />
              </button>
              <div className="flex gap-1 text-amber-400 mb-3">
                {[...Array(t.rating || 5)].map((_, i) => <Star key={i} size={14} className="fill-current" />)}
              </div>
              <p className="text-xs text-slate-300 mb-4 font-light">"{t.content}"</p>
              <div className="font-bold text-white text-xs">{t.name}</div>
              <div className="text-[11px] text-slate-500">{t.company}</div>
            </div>
          ))}
        </div>

        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
            <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 max-w-md w-full">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-lg font-bold text-white">Add Client Review</h3>
                <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-white"><X size={18} /></button>
              </div>
              <form onSubmit={handleCreate} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1">Author Name *</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full h-10 px-3 rounded-xl bg-slate-800 border border-slate-700 text-white text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1">Company *</label>
                  <input
                    type="text"
                    required
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    className="w-full h-10 px-3 rounded-xl bg-slate-800 border border-slate-700 text-white text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1">Review Content *</label>
                  <textarea
                    rows={4}
                    required
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    className="w-full p-3 rounded-xl bg-slate-800 border border-slate-700 text-white text-xs"
                  />
                </div>
                <Button type="submit" className="w-full bg-primary text-white rounded-xl h-10 text-xs font-semibold">Save Review</Button>
              </form>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
