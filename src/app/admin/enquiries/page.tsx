"use client";

import { useEffect, useState } from "react";
import { AdminNav } from "@/components/admin/admin-nav";
import { getAdminEnquiries, updateEnquiryStatus, deleteEnquiry } from "@/lib/api-client";
import { FileQuestion, CheckCircle2, Clock, Trash2, Mail, Phone, Building } from "lucide-react";

export default function AdminEnquiriesPage() {
  const [enquiries, setEnquiries] = useState<any[]>([]);
  const [filterStatus, setFilterStatus] = useState("All");
  const [loading, setLoading] = useState(true);

  const fetchEnquiries = async () => {
    setLoading(true);
    try {
      const res = await getAdminEnquiries(filterStatus !== "All" ? { status: filterStatus } : {});
      if (res.success) setEnquiries(res.enquiries);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEnquiries();
  }, [filterStatus]);

  const handleStatusChange = async (id: string, status: string) => {
    await updateEnquiryStatus(id, status);
    fetchEnquiries();
  };

  const handleDelete = async (id: string) => {
    if (confirm("Delete this enquiry record?")) {
      await deleteEnquiry(id);
      fetchEnquiries();
    }
  };

  return (
    <div className="flex min-h-screen bg-slate-950 text-slate-100">
      <AdminNav />
      <main className="flex-1 p-8 overflow-y-auto">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-2xl font-bold text-white tracking-tight">Customer Quotation Enquiries</h1>
            <p className="text-xs text-slate-400">Track and respond to customer bulk order inquiries</p>
          </div>

          <div className="flex gap-2">
            {["All", "Pending", "In Process", "Quoted", "Completed"].map((st) => (
              <button
                key={st}
                onClick={() => setFilterStatus(st)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold ${
                  filterStatus === st ? "bg-primary text-white" : "bg-slate-900 text-slate-400 border border-slate-800"
                }`}
              >
                {st}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          {enquiries.map((enq) => (
            <div key={enq._id} className="bg-slate-900 border border-slate-800 rounded-3xl p-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
              <div className="space-y-2 max-w-2xl">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-xs font-bold text-accent px-2.5 py-1 rounded-md bg-accent/10">
                    {enq.enquiryNumber}
                  </span>
                  <span className="text-xs text-slate-500">{new Date(enq.createdAt).toLocaleString()}</span>
                </div>
                <h3 className="text-lg font-bold text-white">{enq.name}</h3>
                <div className="flex flex-wrap gap-4 text-xs text-slate-400">
                  <span className="flex items-center gap-1"><Mail size={12} className="text-primary" /> {enq.email}</span>
                  <span className="flex items-center gap-1"><Phone size={12} className="text-primary" /> {enq.phone}</span>
                  {enq.company && <span className="flex items-center gap-1"><Building size={12} className="text-accent" /> {enq.company}</span>}
                </div>
                <p className="text-xs text-slate-300 bg-slate-800/40 p-3 rounded-xl border border-slate-800/80">
                  "{enq.message}"
                </p>
              </div>

              <div className="flex flex-col md:items-end gap-3 w-full md:w-auto">
                <select
                  value={enq.status}
                  onChange={(e) => handleStatusChange(enq._id, e.target.value)}
                  className="bg-slate-800 border border-slate-700 text-xs font-semibold rounded-xl px-3 py-2 text-white"
                >
                  <option value="Pending">Pending</option>
                  <option value="In Process">In Process</option>
                  <option value="Quoted">Quoted</option>
                  <option value="Completed">Completed</option>
                  <option value="Cancelled">Cancelled</option>
                </select>

                <button onClick={() => handleDelete(enq._id)} className="p-2 text-xs text-red-400 hover:bg-red-500/10 rounded-lg flex items-center gap-1">
                  <Trash2 size={14} /> Remove
                </button>
              </div>
            </div>
          ))}

          {enquiries.length === 0 && (
            <div className="text-center py-16 bg-slate-900 border border-slate-800 rounded-3xl text-slate-500 text-sm">
              No enquiries match the selected filter.
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
