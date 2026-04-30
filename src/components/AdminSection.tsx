import React from "react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";
import { LayoutDashboard } from "lucide-react";

const COLORS = ["#4f46e5", "#818cf8", "#c7d2fe"];

export const AdminSection = () => {
    // Mock stats
    const data = [{name: 'Junior', value: 400}, {name: 'Senior', value: 300}, {name: 'Master', value: 100}];
    const stats = { topStudents: [{name: "Ali", points: 1200}, {name: "Vali", points: 1000}] };

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-slate-800">Admin Paneli</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
          <h3 className="font-bold mb-6 flex items-center gap-2"><LayoutDashboard size={18} className="text-indigo-600"/>O'quvchilar taqsimoti</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%"><PieChart><Pie data={data} innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value">{data.map((entry, index) => <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />)}</Pie><Tooltip /></PieChart></ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};
