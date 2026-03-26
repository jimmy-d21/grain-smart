import React from "react";
import {
  ComposedChart,
  Area,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

const SalesChart = ({ peakHours }) => (
  <div className="bg-white p-6 rounded-xl border border-stone-100 shadow-sm flex flex-col h-full">
    <h3 className="text-sm font-bold text-slate-800 mb-6 uppercase tracking-tight">
      Peak Hours - Today
    </h3>
    <div className="flex-grow" style={{ width: "100%", height: 320 }}>
      <ResponsiveContainer width="100%" height="100%">
        <ComposedChart
          data={peakHours}
          margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
        >
          <defs>
            <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#2D4A3E" stopOpacity={0.2} />
              <stop offset="95%" stopColor="#2D4A3E" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid
            strokeDasharray="3 3"
            vertical={false}
            stroke="#F1F5F9"
          />
          <XAxis
            dataKey="time"
            tick={{ fontSize: 10, fill: "#94A3B8" }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            tick={{ fontSize: 10, fill: "#94A3B8" }}
            axisLine={false}
            tickLine={false}
            domain={[0, 800]}
          />
          <Tooltip
            contentStyle={{
              borderRadius: "8px",
              border: "none",
              boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
            }}
          />
          <Legend
            iconType="circle"
            wrapperStyle={{ fontSize: "11px", paddingTop: "20px" }}
          />
          <Area
            type="monotone"
            dataKey="sales"
            name="Sales (₱)"
            stroke="#2D4A3E"
            strokeWidth={2.5}
            fill="url(#colorSales)"
            dot={{ r: 4, fill: "#2D4A3E", stroke: "#fff", strokeWidth: 2 }}
          />
          <Line
            type="monotone"
            dataKey="orders"
            name="Orders"
            stroke="#8B6B4F"
            strokeWidth={2}
            strokeDasharray="5 5"
            dot={{ r: 4, fill: "#fff", stroke: "#8B6B4F", strokeWidth: 2 }}
          />
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  </div>
);

export default SalesChart;
