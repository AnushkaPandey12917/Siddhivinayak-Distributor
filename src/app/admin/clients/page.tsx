"use client";

import { useEffect, useState } from "react";
import { AdminNav } from "@/components/admin/admin-nav";
import { getClients, createClient, deleteClient } from "@/lib/api-client";
import { Users, Plus, Trash2, MapPin, X } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function AdminClientsPage() {
  const [clients, setClients] = useState<any[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [name, setName] = useState("");
  const [location, setLocation] = useState("");

  const fetchClientsList = async () => {
    try {
      const res = await getClients();
      if (res.success) setClients(res.clients);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchClientsList();
  }, []);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await createClient({ name, location });
      if (res.success) {
        setIsModalOpen(false);
        setName("");
        setLocation("");
        fetchClientsList();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (id: string) => {
    if (confirm("Delete partner client?")) {
      await deleteClient(id);
      fetchClientsList();
    }
  };

  return (
    <div className="flex min-h-screen bg-slate-950 text-slate-100">
      <AdminNav />
      <main className="flex-1 p-8 overflow-y-auto">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-2xl font-bold text-white tracking-tight">Partner Clients Manager</h1>
            <p className="text-xs text-slate-400">Manage corporate, hospital, hotel & industrial clients</p>
          </div>
          <Button onClick={() => setIsModalOpen(true)} className="bg-primary hover:bg-primary/90 text-white rounded-xl gap-2 text-xs">
            <Plus size={16} /> Add Partner Client
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {clients.map((cli) => (
            <div key={cli._id} className="bg-slate-900 border border-slate-800 rounded-2xl p-6 flex justify-between items-center">
              <div>
                <h3 className="font-bold text-white text-sm mb-1">{cli.name}</h3>
                <span className="inline-flex items-center gap-1 text-[11px] text-slate-400">
                  <MapPin size={12} className="text-primary" /> {cli.location}
                </span>
              </div>
              <button onClick={() => handleDelete(cli._id)} className="p-2 rounded-lg bg-slate-800 text-red-400 hover:bg-red-500/20">
                <Trash2 size={14} />
              </button>
            </div>
          ))}
        </div>

        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
            <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 max-w-md w-full">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-lg font-bold text-white">Add Partner Client</h3>
                <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-white"><X size={18} /></button>
              </div>
              <form onSubmit={handleCreate} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1">Company / Organization Name *</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Taj Hotels Group"
                    className="w-full h-10 px-3 rounded-xl bg-slate-800 border border-slate-700 text-white text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1">Location *</label>
                  <input
                    type="text"
                    required
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="e.g. Hiranandani / Andheri (W)"
                    className="w-full h-10 px-3 rounded-xl bg-slate-800 border border-slate-700 text-white text-xs"
                  />
                </div>
                <Button type="submit" className="w-full bg-primary text-white rounded-xl h-10 text-xs font-semibold">Save Client</Button>
              </form>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
