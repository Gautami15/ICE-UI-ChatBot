"use client";
import React, { useState } from "react"; 
import FloatingChatWidget from "../components/FloatingChatWidget";
import { FaUserCircle, FaRobot } from "react-icons/fa"; 
import { MdNotifications, MdKeyboardArrowDown } from "react-icons/md";

export default function DashboardPage() {
 
  const [isChatOpen, setIsChatOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="sticky top-0 z-50 flex items-center justify-between px-8 py-2 bg-white shadow-sm w-full">
        <div className="flex items-center gap-4">
          <img src="/logo.png" alt="Logo" className="h-20" />
        </div>

        <div className="flex items-center gap-6">
          
          <button 
            onClick={() => setIsChatOpen(true)} 
            className="flex items-center gap-2 p-2 rounded-lg hover:bg-blue-50 transition-all border border-blue-200"
          >
            <FaRobot className="text-[#2563eb]" size={28} />
            <span className="text-sm font-medium text-[#2563eb]">Support</span>
          </button>

          <div className="relative cursor-pointer p-1">
            <MdNotifications className="text-gray-400" size={28} />
          </div>

          <div className="flex items-center gap-3 pl-4 border-l border-gray-200">
             <FaUserCircle className="text-gray-400" size={40} />
          </div>
        </div>
      </header>

      <main className="p-8 text-center">
        <h1 className="text-2xl font-bold text-gray-800">Welcome to Qualicom Dashboard</h1>
        <p className="text-gray-500">Click the Support button in the top right to start the chat.</p>
      </main>

     
      <FloatingChatWidget 
        forceOpen={isChatOpen} 
        onManualClose={() => setIsChatOpen(false)} 
      />
    </div>
  );
}