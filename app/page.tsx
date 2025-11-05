import Link from "next/link";

export default function HomePage() {
  return (
    <div className="max-w-4xl mx-auto text-center space-y-6">
      <h1 className="text-3xl md:text-5xl font-bold text-railway-blue dark:text-white">
        Anti-Theft Railway Accessories
      </h1>
      <p className="text-gray-600 dark:text-gray-300">
        Track and prevent theft of railway linens (bedsheets, blankets, pillows) using RFID and IoT.
      </p>
      <div className="flex items-center justify-center gap-4">
        <Link href="/signin" className="btn btn-primary">Login to Dashboard</Link>
        <Link href="/alerts" className="btn btn-outline">View Alerts</Link>
      </div>
    </div>
  );
}


