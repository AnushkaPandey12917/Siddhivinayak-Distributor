"use client";

import { useEffect, useState } from "react";
import { AdminNav } from "@/components/admin/admin-nav";
import { getCompanyProfile, updateCompanyProfile } from "@/lib/api-client";
import { Settings, Save, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function AdminSettingsPage() {
  const [profile, setProfile] = useState<any>({
    name: "Siddhivinayak Distributors",
    established: "September 2010",
    type: "Proprietor Firm",
    description: "Supplier of Housekeeping Cleaning Materials for Residential & Commercial Premises.",
    experience: "5+ Years",
    address: "Shree Laxmi Stores, Ganesh Chowk, Golibar Cross Road, Altaf Nagar, Ghatkopar (West), Mumbai – 400086",
    email: "siddhivinayak77d@gmail.com",
    phones: ["+91 98337 54551", "+91 98213 66797"],
  });

  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState("");

  useEffect(() => {
    getCompanyProfile()
      .then((res) => {
        if (res.success && res.profile) setProfile(res.profile);
      })
      .catch((err) => console.error(err));
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setMsg("");
    try {
      const res = await updateCompanyProfile(profile);
      if (res.success) {
        setMsg("Company settings updated successfully!");
        setTimeout(() => setMsg(""), 3000);
      }
    } catch (err: any) {
      setMsg(err.message || "Failed to update profile");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="flex min-h-screen bg-slate-950 text-slate-100">
      <AdminNav />
      <main className="flex-1 p-8 overflow-y-auto">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-2xl font-bold text-white tracking-tight">Company Profile & CMS Settings</h1>
            <p className="text-xs text-slate-400">Edit business details, contact address, phones & leadership</p>
          </div>
        </div>

        {msg && (
          <div className="p-4 mb-6 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-xs flex items-center gap-2">
            <CheckCircle2 size={16} /> {msg}
          </div>
        )}

        <form onSubmit={handleSave} className="bg-slate-900 border border-slate-800 rounded-3xl p-8 max-w-3xl space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-1">Company Name</label>
              <input
                type="text"
                value={profile.name}
                onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                className="w-full h-11 px-4 rounded-xl bg-slate-800 border border-slate-700 text-white text-xs"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-1">Established Date</label>
              <input
                type="text"
                value={profile.established}
                onChange={(e) => setProfile({ ...profile, established: e.target.value })}
                className="w-full h-11 px-4 rounded-xl bg-slate-800 border border-slate-700 text-white text-xs"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-1">Business Type</label>
              <input
                type="text"
                value={profile.type}
                onChange={(e) => setProfile({ ...profile, type: e.target.value })}
                className="w-full h-11 px-4 rounded-xl bg-slate-800 border border-slate-700 text-white text-xs"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-1">Management Experience</label>
              <input
                type="text"
                value={profile.experience}
                onChange={(e) => setProfile({ ...profile, experience: e.target.value })}
                className="w-full h-11 px-4 rounded-xl bg-slate-800 border border-slate-700 text-white text-xs"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-400 mb-1">Company Business Description</label>
            <textarea
              rows={3}
              value={profile.description}
              onChange={(e) => setProfile({ ...profile, description: e.target.value })}
              className="w-full p-4 rounded-xl bg-slate-800 border border-slate-700 text-white text-xs"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-400 mb-1">Registered Address</label>
            <input
              type="text"
              value={profile.address}
              onChange={(e) => setProfile({ ...profile, address: e.target.value })}
              className="w-full h-11 px-4 rounded-xl bg-slate-800 border border-slate-700 text-white text-xs"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-1">Primary Email</label>
              <input
                type="email"
                value={profile.email}
                onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                className="w-full h-11 px-4 rounded-xl bg-slate-800 border border-slate-700 text-white text-xs"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-1">Primary Phone</label>
              <input
                type="text"
                value={profile.phones?.[0] || "+91 98337 54551"}
                onChange={(e) => setProfile({ ...profile, phones: [e.target.value, profile.phones?.[1] || ""] })}
                className="w-full h-11 px-4 rounded-xl bg-slate-800 border border-slate-700 text-white text-xs"
              />
            </div>
          </div>

          <Button type="submit" disabled={saving} className="bg-primary hover:bg-primary/90 text-white rounded-xl h-11 px-8 text-xs font-semibold flex items-center gap-2">
            <Save size={16} /> {saving ? "Saving Changes..." : "Save Settings"}
          </Button>
        </form>
      </main>
    </div>
  );
}
