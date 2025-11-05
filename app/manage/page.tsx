"use client";
import useSWR from "swr";
import { useState } from "react";

const fetcher = (url: string) => fetch(url).then((r) => r.json());

export default function ManagePage() {
  const { data, mutate } = useSWR("/api/items", fetcher, { refreshInterval: 5000 });
  const [form, setForm] = useState({ tagID: "", itemType: "Bedsheet", coach: "", status: "In Train" });

  async function addItem() {
    await fetch("/api/items", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) });
    setForm({ tagID: "", itemType: "Bedsheet", coach: "", status: "In Train" });
    mutate();
  }

  async function delItem(id: string) {
    await fetch(`/api/items?id=${id}`, { method: "DELETE" });
    mutate();
  }

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-semibold">Linen Management</h2>
      <div className="card p-4">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
          <input className="border rounded-md px-3 py-2 bg-transparent" placeholder="Tag ID" value={form.tagID} onChange={(e) => setForm({ ...form, tagID: e.target.value })} />
          <select className="border rounded-md px-3 py-2 bg-transparent" value={form.itemType} onChange={(e) => setForm({ ...form, itemType: e.target.value })}>
            <option>Bedsheet</option>
            <option>Blanket</option>
            <option>Pillow</option>
          </select>
          <input className="border rounded-md px-3 py-2 bg-transparent" placeholder="Coach (e.g., B2)" value={form.coach} onChange={(e) => setForm({ ...form, coach: e.target.value })} />
          <select className="border rounded-md px-3 py-2 bg-transparent" value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}>
            <option>In Train</option>
            <option>In Laundry</option>
            <option>Missing</option>
            <option>Unknown</option>
          </select>
          <button className="btn btn-primary" onClick={addItem}>Add Item</button>
        </div>
      </div>
      <div className="card p-0 overflow-hidden">
        <table className="table">
          <thead>
            <tr>
              <th>Tag ID</th>
              <th>Type</th>
              <th>Coach</th>
              <th>Status</th>
              <th>Last Seen</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {data?.map((i: any) => (
              <tr key={i._id}>
                <td className="font-mono">{i.tagID}</td>
                <td>{i.itemType}</td>
                <td>{i.coach}</td>
                <td>{i.status}</td>
                <td>{i.lastSeen ? new Date(i.lastSeen).toLocaleString() : "-"}</td>
                <td className="text-right">
                  <button className="btn btn-outline" onClick={() => delItem(i._id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}


