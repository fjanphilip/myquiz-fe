import { useState } from "react";
import Navbar from "~/components/Navbar";
import Sidebar from "~/components/Sidebar";

export default function MainLayout({
  children,
}: {
  children?: React.ReactNode;
}) {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <div className="min-h-screen flex flex-col bg-gray-100">
      {/* NAVBAR - SELALU DI ATAS */}
      <Navbar
        sidebarOpen={sidebarOpen}
        toggleSidebar={() => setSidebarOpen(!sidebarOpen)}
      />

      {/* AREA BAWAH NAVBAR */}
      <div className="flex flex-1 overflow-hidden">
        {/* SIDEBAR */}
        <Sidebar isOpen={sidebarOpen} />

        {/* MAIN CONTENT */}
        <main className="flex-1 max-w-7xl mx-auto px-6 py-6 overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
