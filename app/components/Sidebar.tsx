"use client";

import { BookOpen, Bookmark, Search, Settings, Info, Heart } from "lucide-react";

interface SidebarProps {
  onClose: () => void;
}

export default function Sidebar({ onClose }: SidebarProps) {
  const menuItems = [
    { icon: <BookOpen className="w-5 h-5" />, label: "الفهرس", desc: "Surah & Juz Index" },
    { icon: <Search className="w-5 h-5" />, label: "بحث", desc: "Search Quran" },
    { icon: <Bookmark className="w-5 h-5" />, label: "العلامات", desc: "Bookmarks" },
    { icon: <Settings className="w-5 h-5" />, label: "الإعدادات", desc: "Settings" },
  ];

  return (
    <aside className="w-full h-full bg-white border-l border-gray-200 flex flex-col shadow-2xl md:shadow-none">
      <div className="p-6 border-b border-gray-100 flex items-center justify-between">
        <div>
          <h2 className="font-amiri text-2xl font-bold text-primary-800">القرآن الكريم</h2>
          <p className="text-sm text-gray-500 font-sans mt-1">Madinah Mushaf PWA</p>
        </div>
        <button onClick={onClose} className="md:hidden p-2 rounded-full hover:bg-gray-100">
          <svg className="w-5 h-5 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-2">
        {menuItems.map((item, index) => (
          <button 
            key={index}
            className="w-full flex items-center gap-4 p-4 rounded-xl hover:bg-primary-50 hover:text-primary-700 transition-colors group text-right"
          >
            <div className="p-2 rounded-lg bg-gray-50 text-gray-500 group-hover:bg-primary-100 group-hover:text-primary-600 transition-colors">
              {item.icon}
            </div>
            <div className="flex-1">
              <div className="font-bold text-gray-800 group-hover:text-primary-700 transition-colors text-right">{item.label}</div>
              <div className="text-xs text-gray-400 font-sans text-right">{item.desc}</div>
            </div>
          </button>
        ))}
      </div>

      <div className="p-6 border-t border-gray-100 bg-gray-50/50">
        <button className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-gray-100 transition-colors text-gray-600">
          <Info className="w-5 h-5" />
          <span className="font-medium text-sm">About this app</span>
        </button>
      </div>
    </aside>
  );
}
