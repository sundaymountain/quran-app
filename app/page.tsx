"use client";

import { useState } from "react";
import Sidebar from "./components/Sidebar";
import MushafViewer from "./components/MushafViewer";
import { Menu } from "lucide-react";

export default function Home() {
  const [currentPage, setCurrentPage] = useState(1);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleNextPage = () => {
    if (currentPage > 1) setCurrentPage((prev) => prev - 1);
  };

  const handlePrevPage = () => {
    if (currentPage < 604) setCurrentPage((prev) => prev + 1);
  };

  return (
    <main className="flex h-screen w-full overflow-hidden bg-mushaf-bg">
      {/* Sidebar Overlay for mobile */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/20 z-40 md:hidden backdrop-blur-sm transition-opacity"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div className={`fixed inset-y-0 right-0 z-50 w-72 transform transition-transform duration-300 ease-in-out md:relative md:translate-x-0 ${sidebarOpen ? "translate-x-0" : "translate-x-full"}`}>
        <Sidebar onClose={() => setSidebarOpen(false)} />
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col relative h-full w-full">
        {/* Top Navigation Bar */}
        <header className="h-16 border-b border-gray-200 flex items-center justify-between px-4 bg-white/50 backdrop-blur-md absolute top-0 w-full z-30">
          <button 
            onClick={() => setSidebarOpen(true)}
            className="p-2 rounded-full hover:bg-gray-100 transition-colors md:hidden"
          >
            <Menu className="w-6 h-6 text-gray-700" />
          </button>
          
          <div className="flex-1 text-center">
            <h1 className="font-amiri text-2xl font-bold text-primary-800">سورة الفاتحة</h1>
            <p className="text-xs text-gray-500 font-sans">Juz 1 • Page {currentPage}</p>
          </div>
          
          <div className="w-10" /> {/* Spacer for centering */}
        </header>

        {/* Mushaf Viewer Area */}
        <div className="flex-1 overflow-auto pt-16 pb-20 md:pb-0 flex items-center justify-center relative">
          <MushafViewer 
            page={currentPage} 
            onNext={handleNextPage} 
            onPrev={handlePrevPage} 
          />
        </div>

        {/* Bottom Navigation / Controls (Mobile) */}
        <footer className="h-16 border-t border-gray-200 flex items-center justify-between px-6 bg-white absolute bottom-0 w-full z-30 md:hidden">
          <button onClick={handleNextPage} disabled={currentPage === 1} className="p-2 text-primary-700 font-medium disabled:opacity-50">
            الصفحة التالية
          </button>
          <div className="font-sans font-medium text-gray-600 bg-gray-100 px-4 py-1 rounded-full">
            {currentPage}
          </div>
          <button onClick={handlePrevPage} disabled={currentPage === 604} className="p-2 text-primary-700 font-medium disabled:opacity-50">
            الصفحة السابقة
          </button>
        </footer>
      </div>
    </main>
  );
}
