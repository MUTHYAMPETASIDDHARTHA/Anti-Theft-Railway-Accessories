"use client";
import useSWR from "swr";
import { Activity, Package, TriangleAlert } from "lucide-react";
import { Charts } from "@/components/recharts";
import type { ReactNode } from "react";

const fetcher = (url: string) => fetch(url).then((r) => r.json());

export default function DashboardPage() {
  const { data: items } = useSWR("/api/items", fetcher, { refreshInterval: 5000 });
  const { data: alerts } = useSWR("/api/alerts", fetcher, { refreshInterval: 5000 });
  const { data: events } = useSWR("/api/events?limit=10", fetcher, { refreshInterval: 5000 });

  const total = items?.length || 0;
  const missing = items?.filter((i: any) => i.status === "Missing").length || 0;
  const inLaundry = items?.filter((i: any) => i.status === "In Laundry").length || 0;
  const inTrain = items?.filter((i: any) => i.status === "In Train").length || 0;

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-semibold">Dashboard</h2>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <KPI icon={<Package />} label="Total Items" value={total} />
        <KPI icon={<TriangleAlert />} label="Missing Items" value={missing} highlight />
        <KPI icon={<Activity />} label="In Laundry" value={inLaundry} />
        <KPI icon={<Activity />} label="In Train" value={inTrain} />
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="card p-4 lg:col-span-2">
          <h3 className="font-medium mb-2">Trends</h3>
          <Charts />
        </div>
        <div className="card p-4">
          <h3 className="font-medium mb-2">Recent RFID Events</h3>
          <div className="space-y-2 max-h-80 overflow-auto">
            {events?.map((e: any) => (
              <div key={e._id} className="flex items-center justify-between text-sm border-b border-gray-100 dark:border-white/10 pb-2">
                <div className="font-mono">{e.tagID}</div>
                <div className="text-gray-500">{e.status}</div>
                <div className="text-gray-400">{new Date(e.timestamp).toLocaleString()}</div>
              </div>
            )) || <div className="text-gray-500">No events yet.</div>}
          </div>
        </div>
      </div>
      <div className="card p-4">
        <h3 className="font-medium mb-2">Active Alerts</h3>
        <ul className="text-sm">
          {alerts?.filter((a: any) => a.status === "Active").map((a: any) => (
            <li key={a._id} className="flex items-center justify-between py-2 border-b border-gray-100 dark:border-white/10">
              <span className="font-mono">{a.tagID}</span>
              <span className="text-gray-500">{a.message}</span>
              <span className="text-gray-400">{new Date(a.timestamp).toLocaleString()}</span>
            </li>
          )) || <li>No alerts.</li>}
        </ul>
      </div>
    </div>
  );
}

function KPI({ icon, label, value, highlight }: { icon: ReactNode; label: string; value: number; highlight?: boolean }) {
  return (
    <div className={`card p-4 transition-transform hover:scale-[1.01] ${highlight ? "ring-1 ring-red-500/40" : ""}`}>
      <div className="flex items-center gap-3">
        <div className={`p-2 rounded-md ${highlight ? "bg-red-500/10 text-red-600" : "bg-railway-blue/10 text-railway-blue"}`}>{icon}</div>
        <div>
          <div className="text-sm text-gray-500">{label}</div>
          <div className="text-2xl font-semibold">{value}</div>
        </div>
      </div>
    </div>
  );
}


