"use client";
import useSWR from "swr";

const fetcher = (url: string) => fetch(url).then((r) => r.json());

function downloadBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

export default function ReportsPage() {
  const { data: weekly } = useSWR("/api/reports?range=7", fetcher);
  const { data: monthly } = useSWR("/api/reports?range=30", fetcher);

  async function downloadCSV(range: number) {
    const res = await fetch(`/api/reports.csv?range=${range}`);
    const blob = await res.blob();
    downloadBlob(blob, `report-${range}d.csv`);
  }

  async function downloadPDF(range: number) {
    const res = await fetch(`/api/reports.pdf?range=${range}`);
    const blob = await res.blob();
    downloadBlob(blob, `report-${range}d.pdf`);
  }

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-semibold">Reports & Analytics</h2>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ReportCard title="Weekly" data={weekly} onCSV={() => downloadCSV(7)} onPDF={() => downloadPDF(7)} />
        <ReportCard title="Monthly" data={monthly} onCSV={() => downloadCSV(30)} onPDF={() => downloadPDF(30)} />
      </div>
    </div>
  );
}

function ReportCard({ title, data, onCSV, onPDF }: { title: string; data: any; onCSV: () => void; onPDF: () => void }) {
  return (
    <div className="card p-4 space-y-3">
      <div className="flex items-center justify-between">
        <h3 className="font-medium">{title} Summary</h3>
        <div className="flex gap-2">
          <button className="btn btn-outline" onClick={onCSV}>Download CSV</button>
          <button className="btn btn-primary" onClick={onPDF}>Download PDF</button>
        </div>
      </div>
      <div className="text-sm text-gray-600 dark:text-gray-300">
        <p>Total Events: {data?.totalEvents ?? 0}</p>
        <p>Unauthorized Exits: {data?.unauthorizedExits ?? 0}</p>
      </div>
    </div>
  );
}


