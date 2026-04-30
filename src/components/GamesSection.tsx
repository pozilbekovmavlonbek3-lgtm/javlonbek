import React, { useState, useEffect } from "react";
import { Socket } from "socket.io-client";
import { cn } from "../lib/utils";

export const GamesSection = ({ socket }: { socket: Socket | null }) => {
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-slate-800">O'yinlar: So'zlar Jangi</h2>
      <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm text-center">
        <p className="text-slate-500 mb-6">Tez orada onlayn o'yinlar tizimi qayta ishga tushiriladi.</p>
        <button className="bg-indigo-600 text-white px-6 py-3 rounded-2xl font-bold hover:bg-indigo-700">O'yinga ulanish</button>
      </div>
    </div>
  );
};
