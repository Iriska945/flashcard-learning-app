"use client";

import { usePathname } from "next/navigation";
import Navigation from "./Navigation";

export default function GlobalLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  // Paths where we hide the navigation (e.g. login, active lessons)
  const hideNavigation = pathname === '/login' || pathname?.startsWith('/lesson/');

  return (
    <div className="flex min-h-screen bg-gray-50">
      {!hideNavigation && <Navigation />}
      
      {/* Main content area */}
      <div className={`flex-1 flex flex-col ${!hideNavigation ? 'md:ml-64 pb-16 md:pb-0' : ''}`}>
        {children}
      </div>
    </div>
  );
}
