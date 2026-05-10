"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

interface MushafViewerProps {
  page: number;
  onNext: () => void;
  onPrev: () => void;
}

export default function MushafViewer({ page, onNext, onPrev }: MushafViewerProps) {
  const [selectedAyah, setSelectedAyah] = useState<string | null>(null);

  // In a real app, this would be fetched from a JSON file mapped to the page
  // We use placeholder coordinates for demonstration
  const mockAyahOverlays = [
    { id: "1:1", x: "10%", y: "20%", width: "80%", height: "8%" },
    { id: "1:2", x: "10%", y: "28%", width: "80%", height: "15%" },
    { id: "1:3", x: "10%", y: "43%", width: "80%", height: "8%" },
  ];

  // Helper to format page number for URL (e.g., 001, 010, 100)
  const paddedPage = page.toString().padStart(3, '0');
  
  // Using a public API for Madinah Mushaf images as placeholder
  // Note: For a production PWA, these should be cached locally
  const imageUrl = `https://www.globalquran.com/Images/quran/page/${page}.png`;

  return (
    <div className="relative w-full max-w-2xl h-full flex items-center justify-center p-4">
      <AnimatePresence mode="wait">
        <motion.div
          key={page}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3 }}
          className="relative shadow-2xl rounded-sm overflow-hidden bg-white max-h-full aspect-[2/3] ring-1 ring-black/5"
        >
          {/* Mushaf Image */}
          <div className="relative w-full h-full">
             <img 
              src={imageUrl} 
              alt={`Quran Page ${page}`}
              className="w-full h-full object-contain pointer-events-none"
              onError={(e) => {
                 // Fallback if image fails to load
                 (e.target as HTMLImageElement).src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100%25' height='100%25'%3E%3Crect width='100%25' height='100%25' fill='%23fdfbf7'/%3E%3Ctext x='50%25' y='50%25' font-family='sans-serif' font-size='24' text-anchor='middle' fill='%23666'%3EMushaf Page Image %23" + page + "%3C/text%3E%3C/svg%3E"
              }}
            />
            
            {/* Interactive Overlays */}
            <svg className="absolute inset-0 w-full h-full" style={{ zIndex: 10 }}>
              {page === 1 && mockAyahOverlays.map((ayah) => (
                <rect
                  key={ayah.id}
                  x={ayah.x}
                  y={ayah.y}
                  width={ayah.width}
                  height={ayah.height}
                  fill={selectedAyah === ayah.id ? "rgba(212, 175, 55, 0.25)" : "transparent"}
                  className="cursor-pointer hover:fill-mushaf-highlight transition-colors duration-200"
                  onClick={() => setSelectedAyah(ayah.id === selectedAyah ? null : ayah.id)}
                />
              ))}
            </svg>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Action Menu (Appears when Ayah is selected) */}
      <AnimatePresence>
        {selectedAyah && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className="fixed bottom-24 md:bottom-8 left-1/2 -translate-x-1/2 bg-white/90 backdrop-blur-md shadow-xl rounded-2xl p-2 flex items-center gap-2 border border-primary-100 z-50"
          >
            <button className="p-3 rounded-xl hover:bg-primary-50 text-primary-700 transition flex flex-col items-center gap-1">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" /></svg>
              <span className="text-[10px] font-medium">Bookmark</span>
            </button>
            <button className="p-3 rounded-xl hover:bg-primary-50 text-primary-700 transition flex flex-col items-center gap-1">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
              <span className="text-[10px] font-medium">Play</span>
            </button>
            <button className="p-3 rounded-xl hover:bg-primary-50 text-primary-700 transition flex flex-col items-center gap-1">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" /></svg>
              <span className="text-[10px] font-medium">Copy</span>
            </button>
            <button className="p-3 rounded-xl hover:bg-primary-50 text-primary-700 transition flex flex-col items-center gap-1">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" /></svg>
              <span className="text-[10px] font-medium">Share</span>
            </button>
            <div className="w-px h-8 bg-gray-200 mx-1"></div>
            <button 
              onClick={() => setSelectedAyah(null)}
              className="p-3 rounded-xl hover:bg-red-50 text-red-500 transition flex flex-col items-center gap-1"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
              <span className="text-[10px] font-medium">Close</span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
