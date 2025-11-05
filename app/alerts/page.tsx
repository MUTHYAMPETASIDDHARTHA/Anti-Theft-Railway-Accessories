"use client";
import useSWR from "swr";
import { useEffect, useRef, useState } from "react";

const fetcher = (url: string) => fetch(url).then((r) => r.json());

export default function AlertsPage() {
  const { data, mutate } = useSWR("/api/alerts", fetcher, { refreshInterval: 5000 });
  const [soundOn, setSoundOn] = useState(true);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    const activeCount = (data || []).filter((a: any) => a.status === "Active").length;
    if (soundOn && activeCount > 0 && audioRef.current) {
      audioRef.current.currentTime = 0;
      void audioRef.current.play().catch(() => {});
    }
  }, [data, soundOn]);

  async function resolve(id: string) {
    await fetch(`/api/alerts/${id}`, { method: "PUT" });
    mutate();
  }

  return (
    <div className="space-y-6">
      <audio ref={audioRef} src="/alarm.mp3" preload="auto" />
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-semibold">Alerts</h2>
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" checked={soundOn} onChange={(e) => setSoundOn(e.target.checked)} />
          Buzzer Sound
        </label>
      </div>

      <div className="card p-0 overflow-hidden">
        <table className="table">
          <thead>
            <tr>
              <th>Tag ID</th>
              <th>Coach</th>
              <th>Time</th>
              <th>Message</th>
              <th>Status</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {data?.map((a: any) => (
              <tr key={a._id}>
                <td className="font-mono">{a.tagID}</td>
                <td>{a.coach || "-"}</td>
                <td>{new Date(a.timestamp).toLocaleString()}</td>
                <td>{a.message}</td>
                <td>{a.status}</td>
                <td className="text-right">
                  {a.status === "Active" && (
                    <button className="btn btn-primary" onClick={() => resolve(a._id)}>Mark as Resolved</button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}


