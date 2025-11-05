"use client";
import Link from "next/link";
import { useSession, signOut } from "next-auth/react";
import { TrainFront, Bell, LayoutDashboard } from "lucide-react";

export function Navbar() {
  const { data: session } = useSession();
  return (
    <header className="border-b border-gray-200 dark:border-white/10 bg-white/70 dark:bg-[#0b3b84]/60 backdrop-blur supports-[backdrop-filter]:bg-white/60 sticky top-0 z-30">
      <div className="container mx-auto px-4 h-14 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <TrainFront className="text-railway-blue" />
          <Link href="/" className="font-semibold">Anti-Theft Railway Accessories</Link>
        </div>
        <nav className="hidden md:flex items-center gap-4 text-sm">
          <Link href="/dashboard" className="hover:underline inline-flex items-center gap-1"><LayoutDashboard size={16}/> Dashboard</Link>
          <Link href="/alerts" className="hover:underline inline-flex items-center gap-1"><Bell size={16}/> Alerts</Link>
          <Link href="/manage" className="hover:underline">Manage</Link>
          <Link href="/reports" className="hover:underline">Reports</Link>
        </nav>
        <div className="flex items-center gap-3">
          {session?.user ? (
            <>
              <span className="text-xs md:text-sm text-gray-600 dark:text-gray-300">{session.user.email}</span>
              <button className="btn btn-outline" onClick={() => signOut({ callbackUrl: "/" })}>Sign out</button>
            </>
          ) : (
            <Link href="/signin" className="btn btn-primary">Login</Link>
          )}
        </div>
      </div>
    </header>
  );
}


