"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { AdminNav } from "@/components/admin/admin-nav";
import { getDashboardStats } from "@/lib/api-client";
import {
  Package,
  FolderTree,
  FileQuestion,
  Users,
  MessageSquare,
  Clock,
  ArrowUpRight,
  Loader2,
  TrendingUp,
} from "lucide-react";

export default function AdminDashboardPage() {
  const { user, token, loading: authLoading } = useAuth();
  const router = useRouter();
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!authLoading && !token) {
      router.push("/admin/login");
      return;
    }

    if (token) {
      getDashboardStats()
        .then((res) => {
          if (res.success) setData(res);
        })
        .catch((err) => console.error("Dashboard stats fetch error:", err))
        .finally(() => setLoading(false));
    }
  }, [authLoading, token, router]);

  if (authLoading || loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-950 text-white">
        <Loader2 className="w-8 h-8 text-primary animate-spin mb-2" />
        <span className="ml-3 text-sm text-slate-400">Loading Enterprise Analytics...</span>
      </div>
    );
  }

  const stats = data?.stats || {};
  const latestEnquiries = data?.latestEnquiries || [];
  const recentLogs = data?.recentLogs || [];

  const statCards = [
    { title: "Total Products", value: stats.totalProducts || 0, icon: Package, color: "text-blue-500", bg: "bg-blue-500/10" },
    { title: "Total Categories", value: stats.totalCategories || 0, icon: FolderTree, color: "text-amber-500", bg: "bg-amber-500/10" },
    { title: "Customer Enquiries", value: stats.totalEnquiries || 0, icon: FileQuestion, color: "text-purple-500", bg: "bg-purple-500/10" },
    { title: "Pending Quotes", value: stats.pendingEnquiries || 0, icon: Clock, color: "text-emerald-500", bg: "bg-emerald-500/10" },
    { title: "Partner Clients", value: stats.totalClients || 0, icon: Users, color: "text-indigo-500", bg: "bg-indigo-500/10" },
    { title: "Contact Messages", value: stats.totalMessages || 0, icon: MessageSquare, color: "text-rose-500", bg: "bg-rose-500/10" },
  ];

  return (
    <div className="flex min-h-screen bg-slate-950 text-slate-100">
      <AdminNav />
      <main className="flex-1 p-8 overflow-y-auto">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-2xl font-bold text-white tracking-tight">Executive Dashboard</h1>
            <p className="text-xs text-slate-400">Welcome back, {user?.name || "Admin"}</p>
          </div>
          <div className="px-4 py-2 rounded-full bg-slate-900 border border-slate-800 text-xs text-emerald-400 font-semibold flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" /> Live Backend Connected
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 xl:grid-cols-6 gap-5 mb-8">
          {statCards.map((c, i) => {
            const Icon = c.icon;
            return (
              <div key={i} className="bg-slate-900 border border-slate-800 rounded-2xl p-5 flex flex-col justify-between">
                <div className="flex justify-between items-center mb-3">
                  <span className="text-xs text-slate-400 font-medium">{c.title}</span>
                  <div className={`p-2 rounded-xl ${c.bg} ${c.color}`}>
                    <Icon size={18} />
                  </div>
                </div>
                <div className="text-2xl font-bold text-white">{c.value}</div>
              </div>
            );
          })}
        </div>

        {/* Tables Section */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
          {/* Latest Enquiries */}
          <div className="xl:col-span-2 bg-slate-900 border border-slate-800 rounded-3xl p-6">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <FileQuestion className="text-primary w-5 h-5" /> Recent Quotation Enquiries
              </h3>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs text-slate-300">
                <thead className="bg-slate-800/50 text-slate-400 uppercase text-[10px] tracking-wider">
                  <tr>
                    <th className="p-3 rounded-l-xl">Ref No</th>
                    <th className="p-3">Customer</th>
                    <th className="p-3">Phone</th>
                    <th className="p-3">Status</th>
                    <th className="p-3 rounded-r-xl">Date</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60">
                  {latestEnquiries.map((enq: any) => (
                    <tr key={enq._id} className="hover:bg-slate-800/30 transition-colors">
                      <td className="p-3 font-semibold text-white">{enq.enquiryNumber}</td>
                      <td className="p-3">
                        <div className="font-semibold text-slate-200">{enq.name}</div>
                        <div className="text-[10px] text-slate-400">{enq.company || enq.email}</div>
                      </td>
                      <td className="p-3 text-slate-400">{enq.phone}</td>
                      <td className="p-3">
                        <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
                          enq.status === 'Completed' ? 'bg-emerald-500/20 text-emerald-400' :
                          enq.status === 'Pending' ? 'bg-amber-500/20 text-amber-400' : 'bg-blue-500/20 text-blue-400'
                        }`}>
                          {enq.status}
                        </span>
                      </td>
                      <td className="p-3 text-slate-500">{new Date(enq.createdAt).toLocaleDateString()}</td>
                    </tr>
                  ))}
                  {latestEnquiries.length === 0 && (
                    <tr>
                      <td colSpan={5} className="p-6 text-center text-slate-500">No recent enquiries found.</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* Activity Log */}
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6">
            <h3 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
              <Clock className="text-accent w-5 h-5" /> Recent Activity
            </h3>
            <div className="space-y-4 max-h-[380px] overflow-y-auto pr-2">
              {recentLogs.map((log: any) => (
                <div key={log._id} className="p-3 rounded-xl bg-slate-800/40 border border-slate-800 text-xs">
                  <div className="flex justify-between items-center mb-1">
                    <span className="font-bold text-white">{log.action}</span>
                    <span className="text-[10px] text-slate-500">{new Date(log.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                  </div>
                  <p className="text-slate-400 text-[11px]">{log.details || log.userName}</p>
                </div>
              ))}
              {recentLogs.length === 0 && (
                <p className="text-xs text-slate-500 text-center py-8">No activity logs recorded.</p>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
